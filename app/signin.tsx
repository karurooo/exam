import { Container } from "../components";
import { SigninForm } from "../features/auth/components";

export default function SinginPage() {
	return (
		<Container scrollable={true}>
			<SigninForm />
		</Container>
	);
}
