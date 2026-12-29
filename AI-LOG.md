1.- Model name: Qwen2.5-Coder-3B-Instruct
- Ran it locally using Ollama.
- Hugging Face link: https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct

2. What was your best prompt? Why did it work well?
I gave Qwen a prompt explaining how I wanted the JavaScript to work. I asked it to detect when a checkbox was selected or unselected, calculate the number of completed tasks, update the progress bar and counter, and display a readiness message. I also asked it to include a reset button to clear all the checkboxes. This prompt worked well because I clearly explained each functionality I wanted, which helped the AI understand my requirements and generate the code accordingly.

3.When was the AI wrong? How did you identify and fix its mistake?
- The HTML used resetChecklist() while JavaScript defined resetPage().
- The reset button's HTML class and JavaScript ID didn't match.
- Some CSS selectors used classes while the HTML used IDs.
How did i identify it f:
- I checked the HTML and JavaScript together.
- I noticed that the names didn't match.
- I corrected the IDs, function names and selectors.

4. What important decision did you make yourself? Why?
I decided to build PR Ready using only HTML, CSS and JavaScript to keep it simple and beginner-friendly. I also chose seven essential steps so beginners could easily understand and track their PR preparation.