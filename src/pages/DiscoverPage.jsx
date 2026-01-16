import { useParams, useSearchParams } from "react-router-dom";
import { useDiscoveries } from "../hooks/useDiscoveries";
import clamp from "lodash/clamp";
import "./DiscoverPage.css";

export const DiscoverPage = ({ type }) => {
	const [params, setParams] = useSearchParams();

	const { id: genreId } = useParams();
	const page = params.get("page");
	const year = params.get("year");

	const { loading, results, totalPages, totalResults } = useDiscoveries(
		type,
		genreId,
		page,
		year
	);

	const currentPage = clamp(page, 1, totalPages);

	return (
		<div className="discover-page">
			{loading && "Loading..."}

			<div className="results">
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
