import ep1 from '../assets/ep1s.jpeg';
import ep2 from '../assets/ep2.jpeg';
import ep3 from '../assets/ep3.jpeg';
import ep4 from '../assets/ep4.jpeg';
import ep5 from '../assets/ep5.jpeg';
import ep6 from '../assets/ep6.jpeg';

const episodes = [
  { id: 1, img: ep1, link: 'https://www.youtube.com/watch?v=pRJ-Dai3oB0' },
  { id: 2, img: ep2, link: 'https://www.youtube.com/watch?v=YyX0uKap7oc' },
  { id: 3, img: ep3, link: 'https://www.youtube.com/watch?v=NtR8jDK0Z2g' },
  { id: 4, img: ep4, link: 'https://www.youtube.com/watch?v=q0JcAC9UREY' },
  { id: 5, img: ep5, link: 'https://www.youtube.com/watch?v=ZDiMmRcxYZs' },
  { id: 6, img: ep6, link: 'https://www.youtube.com/watch?v=3D2StJ0k-6g' },
];

function Episodes() {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>

      <h1 style={{
        backgroundColor: 'pink',
        color: 'white',
        padding: '20px',
        fontStyle: 'italic'
      }}>
        📺 Episodes
      </h1>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
        marginTop: '20px'
      }}>
        {episodes.map((ep) => (
          <a
            key={ep.id}
            href={ep.link}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none', color: 'pink', fontStyle: 'oblique' }}
          >
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'pink' }}>
              Episode {ep.id}
            </p>
            <img
              src={ep.img}
              alt={`Episode ${ep.id}`}
              style={{
                borderRadius: '15px',
                padding: '5px',
                backgroundColor: 'pink',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                width: '300px'
              }}
            />
          </a>
        ))}

        <p style={{ color: 'pink', fontStyle: 'oblique', fontSize: '18px' }}>
          More Coming Soon! 🌸
        </p>

      </div>
    </div>
  );
}

export default Episodes;