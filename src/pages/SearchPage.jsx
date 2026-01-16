import { useDispatch, useSelector } from "react-redux";
import Banner from "../components/Banner";
import ProductsSection from "../components/ProductsSection";
import "./SearchPage.css";
import { fetchProducts } from "../store/slices/productsSlice";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import getNavigateUrl from "../hooks/useNavigateUrl";
import { useSearchResults } from "../hooks/useSearchResults";
import clamp from "lodash/clamp";

const SearchPage = () => {
	// const dispatch = useDispatch();
	// const filters = useSelector((state) => state.filters);
	// const navigate = useNavigate();

	// console.log({
	// 	filters,
	// });

	// useEffect(() => {
	// 	dispatch(fetchProducts(filters));
	// 	navigate(getNavigateUrl(filters));
	// }, [filters]);

	const [params, setParams] = useSearchParams();
	const query = params.get("name");
	const page = parseInt(params.get("page")) || 1;

	const { loading, results, totalPages, totalResults } = useSearchResults(
		query,
		page
	);

	const currentPage = clamp(page, 1, totalPages);

	return (
		<div className="search-page">
			{/* <ProductsSection /> */}

			{loading && "Loading..."}

			<div className="results">
				{/* <span>Displaying results for "{query}" query</span> */}

				{results?.map((result) => (
					<div key={result.id}>{result.title}</div>
				))}
			</div>

			<div className="footer">
				<button
					onClick={() => {
						setParams((prev) => {
							const newPage = clamp(currentPage - 1, 1, totalPages);

							if (newPage !== currentPage) {
								prev.set("page", newPage);
							}

							return prev;
						});
					}}
				>
					{"<<"}
				</button>
				<span>{`${currentPage}/${totalPages}`}</span>
				<button
					onClick={() => {
						setParams((prev) => {
							const newPage = clamp(currentPage + 1, 1, totalPages);

							if (newPage !== currentPage) {
								prev.set("page", newPage);
							}

							return prev;
						});
					}}
				>
					{">>"}
				</button>
			</div>
		</div>
	);
};

export default SearchPage;
