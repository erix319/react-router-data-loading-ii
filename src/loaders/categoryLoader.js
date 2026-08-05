export default async function fetchCategoryLoader() {
	const url = import.meta.env.DEV
		? 'http://localhost:9000/categories'
		: `${import.meta.env.BASE_URL}categories.json`;
	const res = await fetch(url);

	if (!res.ok) {
		throw new Error(
			`Failed to fetch categories! ${res.status}, ${res.statusText}`,
		);
	}
	const data = await res.json();

	return data;
}
