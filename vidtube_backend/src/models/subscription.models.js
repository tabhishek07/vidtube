import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
    {
        subscriber: {
            type: Schema.Types.ObjectId, //  one who IS SUBSCRIBING
            ref: "User"
        },
        channel: {
            type: Schema.Types.ObjectId,  // one to whome `subscriber` IS SUBSCRIBING
            ref: "User"
        },
    },
    {timestamps : true}
);

export const Subscription = mongoose.model("Subacription", subscriptionSchema);