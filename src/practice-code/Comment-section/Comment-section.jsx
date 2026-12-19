import './Comment-section.css'
import { useActionState, useOptimistic, useState } from 'react'

function CommentSection() {

    async function submitForm(_, formData) {
        const response = await new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() < 0.5) {
                    reject(new Error("Something went wrong!"));
                } else {
                    resolve({
                        message: "saved successfully",
                        data: formData.get("comment-input")
                    });
                }
            }, 3000);
        });

        return response;
    }

    return(
        <div className="comment-section">

        </div>
    )
}

export default CommentSection;