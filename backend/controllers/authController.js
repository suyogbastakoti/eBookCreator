import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//REGISTER USER
export const registerUser = async(req, res)=>{
    try {
        const {name, email, password} = req.body;

        //check required fields
        if(!name || !email || !password){
            return res.status(400).json({message: "Please fill all fields"});
        }

        //check if user already exists
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if(existingUser){
            return res.status(400).json({
                message: "User already exists."
            });
        }

        //Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Create User
        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        //Generate JWT
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        //Store JWT in HTTP-only cookie
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const loginUser = async(req, res)=>{
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message:"Please enter email and password"});
        }

        //Find User, including hidden password field
        const user = await User.findOne({
            email: email.toLowerCase()
        }).select("+password");

        if(!user || !user.password){
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        //compare passwords
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        //Generate JWT
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login Successful",
            user:{
                id:user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};