import React, { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: 'All',
    };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  getFilters() {
    const projects = this.props.projects || [];
    const categories = projects.map((project) => project.category);
    return ['All', ...new Set(categories)];
  }

  getFilteredProjects() {
    const { selected } = this.state;
    const projects = this.props.projects || [];

    if (selected === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === selected);
  }

  render() {
    const filters = this.getFilters();
    const filteredProjects = this.getFilteredProjects();

    return (
      <section className="portfolio">
        <Toolbar
          filters={filters}
          selected={this.state.selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </section>
    );
  }
}

export default Portfolio;