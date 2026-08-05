export default async function fetchProductsLoader() {
	const url = import.meta.env.DEV
		? 'http://localhost:9000/products'
		: `${import.meta.env.BASE_URL}products.json`;
	const res = await fetch(url);

	if (!res.ok) {
		throw new Error(
			`Failed to fetch products! ${res.status}, ${res.statusText}`,
		);
	}
	const data = await res.json();

	return data;
}
