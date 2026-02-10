import css from "./SearchBox.module.css";

interface SearchBoxProps {
  onSubmit: (query: string) => void;
  value: string;
}

export default function SearchBox({ onSubmit, value }: SearchBoxProps) {
  return (
    <input
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSubmit(e.target.value)}
      className={css.input}
      type="text"
      placeholder="Search posts"
      defaultValue={value}
    />
  );
}
