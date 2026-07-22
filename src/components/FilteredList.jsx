import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';
import List from './List'; 
class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      type: "All"
    };
  }

  handleSearch = (event) => {
    this.setState({ search: event.target.value.toLowerCase() });
  }

  handleType = (eventKey) => {
    this.setState({ type: eventKey });
  }

  render() {
    const filteredItems = this.props.items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(this.state.search);
      const matchesType = this.state.type === "All" || item.type === this.state.type;
      return matchesSearch && matchesType;
    });

    return (
      <div className="filtered-list">
        <input type="text" placeholder="Search..." onChange={this.handleSearch} />
        
        <DropdownButton title="Filter" id="dropdown-basic-button" onSelect={this.handleType}>
          <Dropdown.Item eventKey="All">All</Dropdown.Item>
          <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
          <Dropdown.Item eventKey="Vegetable">Vegetable</Dropdown.Item>
        </DropdownButton>

        <List items={filteredItems} />
      </div>
    );
  }
}

export default FilteredList;