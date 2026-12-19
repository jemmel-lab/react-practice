import './ContactForm.css'
import { useActionState } from 'react'

function ContactForm() {

    async function submitForm(_, formData) {
        const name = formData.get("first-name") + " " + formData.get("last-name");

        const message = await new Promise((resolve) => {
            setTimeout(() => {
                resolve("saved successfully");
            }, 3000);
        });

        return { message: `Saving info of ${name} ${message}` };
    }

    const [state, submit, isPending] = useActionState(submitForm, { message: ""});
    
    return (
        <div className="contact-form">
            <h2>Contact Form</h2>
            <form action={submit}>
                <label htmlFor="first-name">
                    First name: <input type="text" name="first-name" id="first-name" required/>
                </label>
                <label htmlFor="last-name">
                    Last name: <input type="text" name="last-name" id="last-name" required/>
                </label>
                <label htmlFor="email">
                    Email: <input type="email" name="email" id="email" required/>
                </label>
                <label htmlFor="mobile-num">
                    Mobile number: <input type="tel" name="mobile-num" id="mobile-num"/>
                </label>
                <label htmlFor="bio">
                    Bio:
                    <textarea name="bio" id="bio"></textarea>
                </label>

                <button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Submit"}</button>
            </form>
            {state.message && (
                <div>
                    <h3>{state.message}</h3>
                </div>
            )}
        </div>
    )
}

export default ContactForm