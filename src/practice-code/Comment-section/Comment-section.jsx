import './Comment-section.css'
import { useActionState, useOptimistic, useState, useEffect } from 'react'

function CommentSection() {

    const [comments, setComments] = useState([
        { id: 1, name: "Helen", comment: "Wonderful" },
        { id: 2, name: "Joshua", comment: "mid" },
        { id: 3, name: "Jaime", comment: "Very satisfied!!"},
        { id: 4, name: "Iverson", comment: "highly recommended"}
    ]);

    async function submitForm(_, formData) {
        const response = await new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() < 0.2) {
                    reject(new Error("Something went wrong!"));
                } else {
                    setComments(prevComments => [...prevComments, { id: Date.now, name: "User", comment: formData.get("comment")}])
                    resolve({
                        message: "saved successfully",
                        data: formData.get("comment-input")
                    });
                }
            }, 3000);
        });

        return response;
    }

    const [state, submit, isPending] = useActionState(submitForm, { message: ""});

    return(
        <div className="comment-section">
            <form action={submit}>
                <label htmlFor="comment">
                    <span>Add a comment:</span>
                    <textarea name="comment" id="comment"></textarea>
                </label>
                <button type="submit">Post</button>
            </form>
            <div className="comments">
                <ul>
                    {comments.map(comment => (<li key={comment.id}><h4>{comment.name}</h4><p>{comment.comment}</p></li>))}
                </ul>
            </div>
        </div>
    )
}

export default CommentSection;