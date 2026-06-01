function Profile({ photo, title, bio }) {
  return (
    <section className="profile">

      <img src={photo} alt="profile" />

      <h2>{title}</h2>
      <p>{bio}</p>

    </section>
  );
}

export default Profile;