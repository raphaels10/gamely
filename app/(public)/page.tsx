// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /
// when not logged in --> to /login

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          Gamely
        </h1>
        <div>Share your gaming interests with users all around the globe!</div>
      </div>
    </div>
  )
}
