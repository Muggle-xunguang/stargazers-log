const repositoryList = document.querySelector("#repository-list");

function renderRepositories(repositories) {
  repositoryList.replaceChildren();

  if (!Array.isArray(repositories) || repositories.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "status";
    emptyMessage.textContent = "No starred repositories to show yet.";
    repositoryList.append(emptyMessage);
    return;
  }

  for (const repository of repositories) {
    const item = document.createElement("li");
    item.className = "repository";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repository.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repository.repository;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repository.description;

    const metadata = document.createElement("small");
    const starredDate = new Date(repository.starred_at);
    const formattedDate = Number.isNaN(starredDate.getTime())
      ? "Date unavailable"
      : `Starred ${starredDate.toLocaleDateString()}`;
    metadata.textContent = `${repository.language} · ${formattedDate}`;

    item.append(title, description, metadata);
    repositoryList.append(item);
  }
}

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status}).`);
    }
    return response.json();
  })
  .then(renderRepositories)
  .catch((error) => {
    const errorMessage = document.createElement("li");
    errorMessage.className = "status";
    errorMessage.textContent = "Unable to load starred repositories. Please try again later.";
    repositoryList.replaceChildren(errorMessage);
    console.error(error);
  });
