
import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["Client", "Freelancer"],
        required: true,
    },
    profileurl: {
        type: String,
        default:""
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now,
    },
    jwtToken: {
        type: String,
    },
    jwtTokenExpire: {
        type: Date,
        
    },

    // about work

    experience:{
        work: [
            {
                title: {
                    type: String,
                    required: true,
                },
                company: {
                    type: String,
                    required: true,
                },
                description: {
                    type: String,
                    required: true,
                },
                startDate: {
                    type: Date,
                    required: true,
                },
                endDate: {
                    type: Date,
                    required: true,
                },
            },
        ],

        education: [
            {
                school: {
                    type: String,
                    required: true,
                },
                degree: {
                    type: String,
                    required: true,
                },
                fieldOfStudy: {
                    type: String,
                    required: true,
                },
            },
        ],
        
    },

    rating: {
        type: Number,
        default: 0
    },

    verifiedBy:{
        type: String,
        default: "Pending"
    },

    numberofProjects: {
        type: Number,
        default: 0
    },

    numberofReviews: {
        type: Number,
        default: 0
    },



    numberofClients: {
        type: Number,
        default: 0
    },

    

    skills: [
        {
            type: String,
            required: true,
        },
    ],

    bio: {
        type: String,
        required: true,
    },

    location: {
        type: String,
        required: true,
    },

    phone: {
        type: String,
        required: true,
    },

    portfolio: {
        type: String,
        
    },

    avgPrice: {
        type: Number,
        default: 0
    },



});

export default mongoose.model("User", userSchema);