# Roll Sheet Email Address Generator

This project helps you generate a CSV file containing student email addresses for mass mailing, based on roll numbers from official college roll sheets. The process is semi-automated using the `index.ipynb` Jupyter notebook.

## How It Works

1. **Obtain the Roll Sheet PDF**
	- Download the official roll sheet PDF for the desired year/semester from the [NIT KKR website](https://nitkkr.ac.in).

2. **Extract Roll Numbers**
	- The PDF is usually multi-paged. Currently, roll numbers must be extracted manually:
	  - Take screenshots of each page of the PDF.
	  - Use a Large Language Model (LLM) such as GPT or Gemini to parse each screenshot and extract roll numbers. (You can upload the screenshot and ask the LLM to list all roll numbers on the page.)
	- Collect all roll numbers into a single CSV file. This CSV will serve as the input for the notebook.

	> **Note:** Future versions may include scripts to automate PDF parsing and roll number extraction using Gemini SDK or similar tools.

3. **Generate Email Addresses**
	- Open `index.ipynb` in Jupyter Notebook or VS Code.
	- Update the input and output CSV file names in the first code cell as needed.
	- Run all cells. The notebook will:
	  - Read roll numbers from your input CSV.
	  - Append `@nitkkr.ac.in` to each roll number to form email addresses.
	  - Save the email addresses to a new output CSV file.

4. **Use the Output CSV**
	- The generated CSV contains all email addresses, ready for use in your mass mailer service.

## Example Workflow

1. Download `BTech2024_RollSheet.pdf` from the college website.
2. Screenshot each page and use an LLM to extract roll numbers.
3. Save roll numbers in `BTech2024_roll_numbers.csv`.
4. Set `inputCSV = 'BTech2024_roll_numbers.csv'` and `outputCSV = 'BTech2024_email_addresses.csv'` in `index.ipynb`.
5. Run the notebook to generate `BTech2024_email_addresses.csv`.

## Future Improvements

- Automate PDF parsing and roll number extraction using Gemini SDK or similar tools.
- Integrate these scripts directly into the notebook for a fully automated workflow.

## Requirements

- Python 3.x
- Jupyter Notebook or VS Code
- Input CSV file containing roll numbers

## License

MIT License