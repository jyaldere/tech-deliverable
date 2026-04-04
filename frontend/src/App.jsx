import { useState, useEffect } from "react";
import QuoteCard from "./components/QuoteCard";
import "./App.css";

function App() {
	const [quotes, setQuotes] = useState([]);
	const [name, setName] = useState("");
	const [message, setMessage] = useState("");
	const [maxAge, setMaxAge] = useState("all");

	// Fetch quotes from backend /api
	async function loadQuotes(range) {
		const res = await fetch(`/api/quotes?max_age=${range}`);
		const data = await res.json();
		setQuotes(data);
	}

	// Handle form submission
	async function handleSubmit(event) {
		
		// NO browser refresh
		event.preventDefault();

		const formData = new FormData();
		formData.append("name", name);
		formData.append("message", message);

		const res = await fetch("/api/quote", {
			method: "POST",
			body: formData,
		});

		if (!res.ok) {
			console.error("Failed to post quote");
			return;
		}

		// Reset form inputs
		setName("");
		setMessage("");

		// Reload quotes
		loadQuotes(maxAge);
	}

	// Load quotes on startup and when filter changes
	useEffect(() => {
		loadQuotes(maxAge);
	}, [maxAge]);

	return (
		<div className="App">
			<body>
				<header className="hero">
					<img src="/quotebook.png" alt="Logo" className="logo" />
					<h1>Hack at UCI Tech Deliverable</h1>
				</header>

				<section className="submit-quote">
					<h2>Submit a quote</h2>
					<form onSubmit={handleSubmit}>
						<label htmlFor="input-name">Name</label>
						<input
							type="text"
							name="name"
							id="input-name"
							required
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>

						<label htmlFor="input-message">Quote</label>
						<input
							type="text"
							name="message"
							id="input-message"
							required
							value={message}
							onChange={(e) => setMessage(e.target.value)}
						/>

						<button type="submit">Submit</button>
					</form>

				</section>
				
				<section className="previous-quotes">
					<h2>Previous Quotes</h2>

					<label>
						Show quotes from:
						<select
							value={maxAge}
							onChange={(e) => setMaxAge(e.target.value)}
							style={{ marginLeft: "0.5rem" }}
						>
							<option value="week">Past Week</option>
							<option value="month">Past Month</option>
							<option value="year">Past Year</option>
							<option value="all">All Time</option>
						</select>
					</label>

					<div className="quotes-grid">
						{quotes.map((q, i) => (
						<QuoteCard key={i} name={q.name} message={q.message} time={q.time} />
						))}
					</div>
				</section>

			</body>
			
		</div>
	);
}

export default App;
