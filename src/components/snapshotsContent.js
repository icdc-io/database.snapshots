import _ from "lodash";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { withRouter } from "react-router-dom";
import "./snapshotsContent.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Input, Popup, Table } from "semantic-ui-react";
import { fetchSnapshots, restoreSnapshots } from "../AppActions";
import restoreIcon from "../assets/restore-snap.svg";
import snapIcon from "../assets/snap.svg";
import { snapshotsListheaders } from "../constants/initialData";
import { onSearch } from "../utils/search";

const ApiButton = React.lazy(() => import("container/ApiButton"));

const SnapshotsContent = () => {
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const snapshots = useSelector((state) => state.SnapshotsStore.snapshots);

  const user = useSelector((state) => state.host.user);
  const baseUrls = useSelector((state) => state.host.baseUrls);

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

  const displayHeaders = snapshotsListheaders.map((item, key) => (
    <Table.HeaderCell
      key={key}
      sorted={column === item.name ? direction : null}
      onClick={() => {
        if (item.sortable) {
          handleSort(item.name);
        }
      }}
    >
      {item.headerName ? t(item.headerName) : ""}
    </Table.HeaderCell>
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
            <div
              className="process"
              onClick={() => dispatch(restoreSnapshots(snapshot.id))}
            >
              <img src={restoreIcon} width={29} alt="Restore icon" />
            </div>
          ) : snapshot.state_name === "Unavailable" ? (
            <Popup
              position="left center"
              inverted
              content={t("snapshotPopupContent")}
              trigger={
                <div className="process-unavailable">
                  <img src={restoreIcon} width={29} alt="Restore icon" />
                </div>
              }
            />
          ) : (
            <div className="process-restoring">
              <span>{t("restoringDots")}</span>
              <div className="loader" />
            </div>
          );
      }
      return (
        <Table.Cell key={key} width={header.width}>
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const snapshotsNotFound = (
    <Table.Row className="snapshots-not-found">
      <Table.Cell colSpan="8">
        <div className="snapshots-not-found-item">
          <p>{t("snapshotsEmpty")}</p>
        </div>
      </Table.Cell>
    </Table.Row>
  );

  const displayTableData = filteredData.map((el, key) => (
    <Table.Row key={key}>{tableCells(el)}</Table.Row>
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
        <Input
          className="small-input"
          icon="search"
          placeholder={t("searchByKeyword")}
          onChange={(event) => setSearch(event.target.value)}
          value={search}
        />
        <div style={{ display: "flex" }}>
          <ApiButton
            service="database"
            element="snapshots"
            user={user}
            locationUrl={baseUrls[user.location]}
          />
        </div>
      </div>
      <div className="table-container" style={{ minHeight: 590 }}>
        <Table className="snapshots-list-table" selectable={false} sortable>
          <Table.Header>
            <Table.Row>{displayHeaders}</Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredData.length === 0 ? snapshotsNotFound : displayTableData}
          </Table.Body>
        </Table>
      </div>
    </div>
  );
};

export default SnapshotsContent;
