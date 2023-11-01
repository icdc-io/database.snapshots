import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter } from "react-router-dom";
import "./snapshotsContent.scss";
import { Input, Popup, Table } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { snapshotsListheaders } from "../constants/initialData";
import processIcon from "../assets/process.svg";
import { fetchSnapshots, restoreSnapshots } from "../AppActions";
import { onSearch } from "../utils/search";

const ApiButton = React.lazy(() => import("container/ApiButton"));

const SnapshotsContent = ({ t, history }) => {
  window.goToRootRoute = () => history.push("/snapshots");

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
  }, [dispatch]);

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

    direction === "ascending" ? setDirection("descending") : setDirection("ascending");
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

      if (header.name === "created_at") {
        content = snapshot[header.name].replace(/T/g, " ");
      }

      if (header.name === "process") {
        content =
          snapshot.state_name === "Available" ? (
            <div className="process" onClick={() => dispatch(restoreSnapshots(snapshot.id))}>
              <img src={processIcon} />
            </div>
          ) : snapshot.state_name === "Unavailable" ? (
            <Popup
              position="left center"
              inverted
              content={t("snapshotPopupContent")}
              trigger={
                <div className="process-unavailable">
                  <img src={processIcon} />
                </div>
              }
            />
          ) : (
            <div className="process-restoring">
              <span>{t("restoringDots")}</span>
              <div className="loader"></div>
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

  const displayTableData = filteredData.map((el, key) => <Table.Row key={key}>{tableCells(el)}</Table.Row>);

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
        <Input className="small-input" icon="search" placeholder={t("searchByKeyword")} onChange={(event) => setSearch(event.target.value)} value={search} />
        <div style={{ display: "flex" }}>
          <ApiButton element="snapshots" user={user} locationUrl={baseUrls[user.location]} />
        </div>
      </div>
      <div className="table-container" style={{ minHeight: 590 }}>
        <Table className="snapshots-list-table" selectable={false} padded sortable basic="very">
          <Table.Header>
            <Table.Row>{displayHeaders}</Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredData.length > 0 ? (
              displayTableData
            ) : (
              <Table.Row>
                <Table.Cell className="empty-list-cell">
                  <div className="empty-list">{t("snapshotsEmpty")}</div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>

        {/* {filteredData.length === 0 && search && <div className="empty-table">{t("noSearchResults")}</div>} */}
      </div>
    </div>
  );
};

SnapshotsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(SnapshotsContent);
