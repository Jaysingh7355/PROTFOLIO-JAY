import Container from "@/Components/Container";
import Image from "next/image";

export default function Home() {
  return (
    <div className="jutify-start flex min-h-screen items-start">
      <Container className="min-h-screen">
        <h1 className="text-primary text-2xl font-bold tracking-tight md:text-4xl">
          Hello, There!
        </h1>
        <p>
          I'm Jay Singh, a full-stack developer specializing in the MERN stack,
          Next.js and python. Welcome to my portfolio website!
        </p>
      </Container>
    </div>
  );
}
