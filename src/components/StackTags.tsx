const StackTags = ({ stack }: { stack: string[] }) => (
  <ul aria-label="Tech stack" className="mt-2 flex flex-wrap gap-1.5">
    {stack.map((tech) => (
      <li
        key={tech}
        className="rounded-full bg-colorText/10 px-2 py-0.5 text-xs"
      >
        {tech}
      </li>
    ))}
  </ul>
);

export default StackTags;
