import jazzy from '../assets/Jaz.jpeg';
import set from '../assets/set.jpeg';
import camera from '../assets/hkittycamera.jpeg';

const products = [
  { id: 1, img: jazzy, name: 'Hello Kitty Plushie with Strawberry' },
  { id: 2, img: set, name: 'Back to School Set' },
  { id: 3, img: camera, name: 'Hello Kitty Camera' },
];

function Store() {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>

      <h1 style={{
        backgroundColor: 'pink',
        color: 'white',
        padding: '20px',
        fontStyle: 'italic'
      }}>
        🛍️ Store
      </h1>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
        marginTop: '20px'
      }}>
        {products.map((product) => (
          <a
            key={product.id}
            href="/contact"
            style={{
              textDecoration: 'none',
              backgroundColor: 'pink',
              color: 'purple',
              padding: '10px 25px',
              borderRadius: '50px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(255, 105, 180, 0.3)'
            }}
          >
            <img
              src={product.img}
              alt={product.name}
              style={{
                width: '200px',
                height: '200px',
                borderRadius: '15px',
                display: 'block',
                margin: '0 auto'
              }}
            />
            <p>{product.name}</p>
          </a>
        ))}
      </div>

    </div>
  );
}

export default Store;