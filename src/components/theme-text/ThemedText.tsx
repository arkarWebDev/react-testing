interface ThemedTextProps {
  text?: string;
}

function ThemedText({ text = "Default text" }: ThemedTextProps) {
  return <div data-testid="text">{text}</div>;
}

export default ThemedText;

// props text -> render text
// no text -> default text render
