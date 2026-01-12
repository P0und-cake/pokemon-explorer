interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="rounded-lg bg-red-900/50 p-4 text-red-200">
      <p>{message}</p>
    </div>
  );
}
