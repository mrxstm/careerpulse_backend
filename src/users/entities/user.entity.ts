import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from 'mongoose';

// gives User entity Mongoose document and properties like : .save() .deleteOne() etc
export type UserDocument = HydratedDocument<User>; 

@Schema({timestamps: true})
export class User {
    @Prop({    
        required: [true, 'Name is required'],
        trim: true 
    })
    name : string;

    @Prop({
        required: [true, 'Email is required'],
        unique: true, 
        trim: true, 
        lowercase: true
    })
    email : string;

    @Prop({
        required: [true, 'Password is required'],
    })
    password : string

    @Prop({ 
        default: "placeholder_profile.png", 
        trim: true 
    })
    profilePicture: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
