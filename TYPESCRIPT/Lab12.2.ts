function printInputValue(): void {
  const inputElement = elem as HTMLInputElement;

  if (inputElement) {
    console.log("Username:", inputElement.value);
  }
}
