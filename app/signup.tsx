import { Container } from "../components";
import { SignupForm } from "../features/auth/components";

export default function SignupPage() {
	return (
		<Container scrollable={true}>
			<SignupForm />
		</Container>
	);
}
