import { Link } from "react-router-dom";
import Button from "../components/common/Button";

function SignUp() {
  return (
    <section className="mx-auto flex w-full max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
      <p className="mt-3 text-sm text-slate-600">Start your crypto journey with this Coinbase-style signup UI.</p>

      <form className="mt-8 space-y-4 rounded-2xl border border-[#e9edf5] bg-white p-6 shadow-sm">
        <label className="block text-sm font-medium text-slate-700">
          Full Name
          <input
            type="text"
            placeholder="Your name"
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            placeholder="Create password"
            className="mt-1 w-full rounded-lg border border-[#d7deeb] px-3 py-2.5 outline-none ring-[#0052ff] focus:ring-2"
          />
        </label>

        <Button type="button" className="w-full">
          Create account
        </Button>
      </form>

      <p className="mt-5 text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/signin" className="font-semibold text-[#0052ff] hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  );
}

export default SignUp;
