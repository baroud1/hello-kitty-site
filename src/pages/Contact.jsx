function Contact() {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>

      <h1 style={{
        backgroundColor: 'pink',
        color: 'white',
        padding: '20px',
        fontStyle: 'italic'
      }}>
        💌 Contact Us
      </h1>

      <div style={{
        maxWidth: '500px',
        margin: '30px auto',
        backgroundColor: '#fff0f5',
        padding: '30px',
        borderRadius: '20px',
        boxShadow: '0 4px 15px rgba(255, 105, 180, 0.3)'
      }}>

        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ color: 'palevioletred', fontWeight: 'bold' }}>Full Name</label>
          <input
            type="text"
            placeholder="Your name"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ color: 'palevioletred', fontWeight: 'bold' }}>Email</label>
          <input
            type="email"
            placeholder="Your email"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '15px', textAlign: 'left' }}>
          <label style={{ color: 'palevioletred', fontWeight: 'bold' }}>Message</label>
          <textarea
            placeholder="Write your message..."
            rows="4"
            style={{ ...inputStyle, resize: 'none' }}
          />
        </div>

        <button style={{
          backgroundColor: 'pink',
          color: 'white',
          border: 'none',
          padding: '10px 30px',
          borderRadius: '50px',
          fontWeight: 'bold',
          fontSize: '16px',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(255, 105, 180, 0.3)'
        }}>
          Send 🌸
        </button>

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginTop: '5px',
  borderRadius: '10px',
  border: '2px solid pink',
  outline: 'none',
  fontFamily: 'sans-serif',
  fontSize: '14px'
};

export default Contact;