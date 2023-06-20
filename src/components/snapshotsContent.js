import React, { useState } from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter } from "react-router-dom";
import "./snapshotsContent.scss";
import { Icon, Input, Table } from "semantic-ui-react";
import { useSelector } from "react-redux";
import { mockSnapshots } from "../mockData";
import { snapshotsListheaders } from "../constants/initialData";
import processIcon from "../assets/process.svg";

const ApiButton = React.lazy(() => import("container/ApiButton"));

const SnapshotsContent = ({ t, history }) => {
  window.goToRootRoute = () => history.push("/snapshots");

  const [searchTerm, setSearchTerm] = useState("");
  const [direction, setDirection] = useState("ascending");
  const [column, setColumn] = useState(null);
  const [gateways, setGateways] = useState([]);

  const user = useSelector((state) => state.host.user);
  const baseUrls = useSelector((state) => state.host.baseUrls);

  const handleSort = (columnName) => {
    if (column !== columnName) {
      setColumn(columnName);
      setGateways(_.sortBy(gateways, [columnName]));
      setDirection("ascending");
      return;
    }

    direction === "ascending" ? setDirection("descending") : setDirection("ascending");
    setGateways(gateways.reverse());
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

      if (header.name === "process") {
        content = <div className="process"><img src={processIcon}/></div>
      }
      return (
        <Table.Cell key={key} width={header.width}>
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const displayTableData = mockSnapshots.map((el, key) => <Table.Row key={key}>{tableCells(el)}</Table.Row>);

  return (
    <div className="snapshots">
      <div className="snapshots-header">
        <h2>{t("snapshots")}</h2>
        <p>{t("snapshotsDescript")}</p>
      </div>
      <div className="snapshots-actions">
        <Input className="small-input" icon="search" placeholder={t("searchByKeyword")} onChange={(event) => setSearchTerm(event.target.value)} value={searchTerm} />
        <div style={{ display: "flex" }}>
          <ApiButton element="vpnGateway" user={user} locationUrl={"baseUrls[user.location]"} />
        </div>
      </div>
      <div className="table-container" style={{ height: 590 }}>
        <Table className="snapshots-list-table" selectable={false} padded sortable basic="very">
          <Table.Header>
            <Table.Row>{displayHeaders}</Table.Row>
          </Table.Header>
          <Table.Body>{displayTableData}</Table.Body>
        </Table>

        {searchTerm && <div className="empty-table">{t("noSearchResults")}</div>}
      </div>
    </div>
  );
};

SnapshotsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(SnapshotsContent);
