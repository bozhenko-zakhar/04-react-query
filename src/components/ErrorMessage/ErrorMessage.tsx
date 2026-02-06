import css from "./ErrorMessage.module.css"

interface ErrorMessageProps {
	message: string;
}

export default function ErrorMessage({message}: ErrorMessageProps) {
	return (
		<>
		{
			message
			? <p className={css.text}>{message}</p>
			: <p className={css.text}>There was an error, please try again...</p>
		}
		</>
	)
}