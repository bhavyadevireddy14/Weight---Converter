# Massly – Weight Converter

Massly is a web-based weight conversion application developed using HTML, CSS, and JavaScript. It allows users to convert values between different metric and imperial weight units through a simple and user-friendly interface.

## Features

- Convert between seven weight units: milligrams (mg), grams (g), kilograms (kg), metric tonnes (t), ounces (oz), pounds (lb) and stone (st).
- Swap source and target units.
- Quick conversion options.
- Copy converted results.
- Copy conversion formulas.
- Input validation and error messages.
- Reset functionality.
- Responsive user interface.

## Screenshots

### Home Page
![Home Page](homepage.png)

### Weight Conversion
![Weight Conversion](conversion.png)

### Unit Swapping
![Unit Swapping](swap.png)

### Input Validation
![Input Validation](validation.png)

## Project Documentation

- [Project Report](Weight_Converter_Project_Report.pdf)
- [Project Presentation](Weight_Converter_Project_Presentation.pptx)

## Technologies Used

- HTML5 – Structure of the website.
- CSS3 – Styling and responsive design.
- JavaScript – Conversion calculations and interactive functionality.

## APIs

Not Applicable.

This project does not use any external APIs. All weight conversion calculations are performed locally using JavaScript and predefined conversion factors.

## Database

Not Applicable.

This application does not require a database because it does not store user information or conversion history.

## How to Run

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open index.html.
5. Right-click inside the HTML editor and select Open with Live Server.
6. The Weight Converter website will open in your browser.

## Project Structure

```text
Weight-Converter/
│
├── README.md
├── index.html
├── style.css
├── script.js
├── homepage.png
├── conversion.png
├── swap.png
├── validation.png
├── Weight_Converter_Project_Report.pdf
└── Weight_Converter_Project_Presentation.pptx
```

## Conversion Formula

The application uses kilograms as the common reference unit.

```text
Converted Value = (Input Value × Source Unit Factor) / Target Unit Factor
```

## Limitations

- Requires a modern web browser.
- Does not store conversion history.
- Does not support custom measurement units.
- Does not connect to external APIs or databases.

## Sample Conversions

| Input | From | To | Expected Result |
|---|---|---|---|
| 2.5 | kg | g | 2500 g |
| 500 | g | kg | 0.5 kg |
| 10 | lb | kg | 4.5359237 kg |
| 1 | t | kg | 1000 kg |
| 1000 | mg | g | 1 g |

## Project Details

**Project Name:** Weight Converter  
**Project Prototype Developed By:**

| S. No. | Roll Number | Student Name |
|---|---|---|
| 1 | 2025DAMBT10502 | D. Bhavya |
| 2 | 2025DAMBT10569 | Sk. Asif Ali |
| 3 | 2025DAMBT10570 | Sk. Charisma |
| 4 | 2025DAMBTT10571 | SK. Gousul Haniya |
| 5 | 2025DAMBT10572 | SK. Halima Sadhiya |
| 6 | 2025DAMBT10573 | B. Lisa Wesley |
