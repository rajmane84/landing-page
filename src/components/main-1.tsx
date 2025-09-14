import React from 'react'
import { GartnerLogo, StarIcon } from "@/components/icons";
import Container from './container';

const MainOne = () => {
  return (
    <Container>
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6 px-4 py-22">
        <p className="text-primary text-sm">
          For fast moving engineering teams.
        </p>
        <h1 className="mb-1 text-center text-6xl tracking-tight text-black">
          Manage and simulate agentic
          <span className="text-primary text-6xl tracking-tight">
            {" "}
            workflows
          </span>
        </h1>
        <div className="flex flex-col items-center justify-center gap-5">
          <p className="text-center text-sm text-neutral-400">
            We empower developers and technical teams to create, simulate, and
            manage AI-driven workflows visually
          </p>
          <div className="flex items-center gap-4">
            <button className="cursor-pointer rounded-xl bg-neutral-900 px-6 py-2 dark:bg-neutral-100 dark:text-black">
              <span className="text-white">Start building</span>
            </button>
            <button className="cursor-pointer rounded-xl border border-neutral-300 bg-neutral-100 px-6 py-2 hover:bg-neutral-300">
              <span className="text-neutral-500">View pricing</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3].map((_, index) => (
              <StarIcon key={index} />
            ))}
          </div>
          <span className="h-6 w-px bg-neutral-300"></span>
          <div className="flex items-center gap-2">
            <p className="text-sm text-neutral-500">
              Innovative AI solution 2025 by
            </p>
            <GartnerLogo className="size-12 sm:size-16" />
          </div>
        </div>
      </div>
    </Container>
  );
}

export default MainOne
