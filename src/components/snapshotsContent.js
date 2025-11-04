import _ from "lodash";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { fetchSnapshots, restoreSnapshots } from "../AppActions";
import restoreIcon from "../assets/restore-snap.svg";
import snapIcon from "../assets/snap.svg";
import { snapshotsListheaders } from "../constants/initialData";
import { onSearch } from "../utils/search";
import "./snapshotsContent.scss";
import ErrorScreen from "container/ErrorScreen";
import { Input } from "container/Input";
import Loader from "container/Loader";
import Popup from "container/Popup";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "container/Table";
import SnapshotsApiButton from "./SnapshotsApiButton";

const SnapshotsContent = () => {
	const { t } = useTranslation();

	const dispatch = useDispatch();

	const snapshots = useSelector((state) => state.SnapshotsStore.snapshots);
	const snapshotsFetchStatus = useSelector(
		(state) => state.SnapshotsStore.snapshotsFetchStatus,
	);

	const user = useSelector((state) => state.host.user);

	const [search, setSearch] = useState("");
	const [direction, setDirection] = useState("ascending");
	const [column, setColumn] = useState(null);
	const [filteredData, setFilteredData] = useState([]);

	useEffect(() => {
		dispatch(fetchSnapshots());
	}, [dispatch, user]);

	useEffect(() => {
		setFilteredData(onSearch(snapshots, search));
	}, [search, snapshots]);

	const handleSort = (columnName) => {
		if (column !== columnName) {
			setColumn(columnName);
			setFilteredData(_.sortBy(filteredData, [columnName]));
			setDirection("ascending");
			return;
		}

		direction === "ascending"
			? setDirection("descending")
			: setDirection("ascending");
		setFilteredData(filteredData.reverse());
	};

	const onSort = (name) => () => handleSort(name);

	const displayHeaders = snapshotsListheaders.map((item, key) => (
		<TableHead
			key={key}
			sorted={column === item.name ? direction : undefined}
			onSort={item.sortable ? onSort(item.name) : undefined}
		>
			{item.headerName ? t(item.headerName) : ""}
		</TableHead>
	));

	const tableCells = (snapshot) => {
		const tableRow = snapshotsListheaders.map((header, key) => {
			let content = snapshot[header.name];

			if (header.name === "name") {
				content = (
					<div className="name-cell">
						<img src={snapIcon} width={29} alt="Snap icon" />
						{snapshot[header.name]}
					</div>
				);
			}

			if (header.name === "created_at") {
				content = snapshot[header.name].replace(/T/g, " ");
			}

			if (header.name === "process") {
				content =
					snapshot.state_name === "Available" ? (
						// biome-ignore lint/a11y/noStaticElementInteractions: temporary fix
						<div
							className="process"
							onClick={() => dispatch(restoreSnapshots(snapshot.id))}
						>
							<img src={restoreIcon} width={29} alt="Restore icon" />
						</div>
					) : snapshot.state_name === "Unavailable" ? (
						<Popup content={t("snapshotPopupContent")}>
							<button className="process-unavailable" type="button">
								<img src={restoreIcon} width={29} alt="Restore icon" />
							</button>
						</Popup>
					) : (
						<div className="process-restoring">
							<span>{t("restoringDots")}</span>
							<div className="loader" />
						</div>
					);
			}
			return (
				<TableCell key={key} width={header.width}>
					{content || "—"}
				</TableCell>
			);
		});
		return tableRow;
	};

	const snapshotsNotFound = (
		<TableRow className="snapshots-not-found">
			<TableCell colSpan="100">
				{snapshotsFetchStatus === "pending" ? (
					<Loader />
				) : snapshotsFetchStatus === "rejected" ? (
					<ErrorScreen />
				) : (
					<div className="snapshots-not-found-item">
						<p>{t("snapshotsEmpty")}</p>
					</div>
				)}
			</TableCell>
		</TableRow>
	);

	const displayTableData = filteredData.map((el, key) => (
		<TableRow key={key}>{tableCells(el)}</TableRow>
	));

	return (
		<div className="snapshots">
			<div className="snapshots-header">
				<div className="snapshots-header-item">
					<h2>{t("snapshots")}</h2>
					<div className="mark">{snapshots.length}</div>
				</div>
				<p>{t("snapshotsDescript")}</p>
			</div>
			<div className="snapshots-actions">
				<div className="small-input">
					<Input
						variant="search"
						placeholder={t("searchByKeyword")}
						onChange={(event) => setSearch(event.target.value)}
						value={search}
					/>
				</div>

				<div className="flex">
					<SnapshotsApiButton />
				</div>
			</div>
			<div className="table-container">
				<Table className="snapshots-list-table">
					<TableHeader>
						<TableRow>{displayHeaders}</TableRow>
					</TableHeader>
					<TableBody>
						{snapshotsFetchStatus === "fulfilled" && filteredData.length > 0
							? displayTableData
							: snapshotsNotFound}
					</TableBody>
				</Table>
			</div>
		</div>
	);
};

export default SnapshotsContent;
