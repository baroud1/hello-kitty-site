import kittyGif from '../assets/huna04.gif';

function Home() {
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      
      <h1 style={{
        backgroundColor: 'pink',
        color: 'white',
        padding: '20px',
        fontStyle: 'italic'
      }}>
        🎀 Hello Kitty 🎀
      </h1>

      <h2 style={{ color: 'pink' }}>What is Hello Kitty?</h2>

      <p style={{ color: 'palevioletred', maxWidth: '600px', margin: '0 auto' }}>
        Hello Kitty (officially Kitty White) is a globally iconic fictional character 
        owned by the Japanese company Sanrio, created in 1974. Representing Japanese 
        kawaii (cute) culture, she is depicted as a British white cat with a red bow 
        and no mouth, designed to symbolize friendship and universal emotion.
      </p>

      <hr style={{ border: 'none', height: '2px', backgroundColor: 'pink', margin: '20px auto', width: '60%' }} />

      <div>
        <img src={kittyGif} alt="Hello Kitty" style={{ borderRadius: '15px', maxWidth: '300px' }} />
      </div>

      <p style={{ color: 'palevioletred', maxWidth: '600px', margin: '20px auto' }}>
        Representing kawaii (cute) culture, she is depicted as a British girl with a 
        red bow, no mouth, and a simple, minimalist aesthetic. While often mistaken 
        for a cat, she is described as a stylized cartoon "little girl" who lives in London.
      </p>

      <h2 style={{ color: 'pink' }}>How did Hello Kitty rise to fame?</h2>

      <p style={{ color: 'palevioletred', maxWidth: '600px', margin: '0 auto 40px' }}>
        She first appeared in the United States in 1976 when Sanrio opened a Gift Gate 
        store in San Jose, California. Hello Kitty sold well immediately after her 1975 
        launch, and Sanrio's sales increased sevenfold. Due to Japan's growing economy, 
        many Japanese children could afford to buy Hello Kitty products.
      </p>

    </div>
  );
}

export default Home;