import bcrypt from "bcrypt";
import User from "../model/User.js"; // apna model import karo


// SIGN IN

const sign_in = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Find user by username or email
        const user = await User.findOne({ $or: [{ username }, { email }] });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Password is not correct" });
        }

       
        return res.status(200).json({
            message: "Login successful",
            username: user.username,  
        });

    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};


// SIGN UP
const sign_up = async (req, res) => {
    const { username, password, confirmPassword, email } = req.body;

    try {
        const existUser = await User.findOne({ username });

        if (existUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            password: hashPassword,
            email
        });

        await newUser.save();
        return res.status(201).json({ message: "User created successfully" });

    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

const getUserHistory = async (req, res) => {
    const { token } = req.query;

    try {
        const user = await User.findOne({ token: token });
        const meetings = await Meeting.find({ user_id: user.username })
        res.json(meetings)
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const user = await User.findOne({ token: token });

        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}


export { sign_up, sign_in , getUserHistory, addToHistory };
