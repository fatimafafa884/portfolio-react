const projects = [
  {
    title: "Projeto 1",
    description: "Meu primeiro projeto",
    link: "#"
  },
  {
    title: "Projeto 2",
    description: "Outro projeto",
    link: "#"
  }
];

export default function Projects() {
  return (
    <section>
      <h2>Meus Projetos</h2>

      {projects.map((p, index) => (
        <div key={index}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <a href={p.link}>Ver projeto</a>
        </div>
      ))}
    </section>
  );
}