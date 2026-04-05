import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [step, setStep] = useState(1);
  const [hearts, setHearts] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // KONFIGURASI: 18 FOTO
  const totalPhotos = 18;
  const photos = Array.from({ length: totalPhotos }, (_, i) => `/images/foto${i + 1}.jpg`);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Musik butuh klik user", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const startExperience = () => {
    setStep(2);
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(e => console.log("Musik", e));
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (step === 3) {
      const generatedHearts = Array.from({ length: 40 }).map((_, i) => ({
        id: `sakura-${i}`,
        left: Math.random() * 100,
        duration: Math.random() * 5 + 3,
        delay: Math.random() * 5,
        size: Math.random() * 20 + 10
      }));
      setHearts(generatedHearts);
    }
  }, [step]);

  return (
    <div className="app-container">
      <button className="music-control" onClick={toggleMusic}>
        {isPlaying ? '🎵 Musik: On' : '🔇 Musik: Off'}
      </button>

      <audio ref={audioRef} loop>
        <source src="/aboutyou.mp3" type="audio/mpeg" />
      </audio>

      {/* --- PAGE 1 --- */}
      {step === 1 && (
        <div className="card-glass fade-in">
          <h1 className="pink-text title-font" style={{fontSize: '3.5rem'}}>Halo, Tacca..</h1>
          <p className="body-font" style={{margin: '20px 0', color: '#8D6E63'}}>
            I have a message for you, please read it. <br/>
            di baca ya kebooo.. awas kalo gak di baca😑
          </p>
          <button className="btn-main body-font" onClick={startExperience}>
            Pesan Buat Tacca 💕
          </button>
        </div>
      )}

      {/* --- PAGE 2 --- */}
      {step === 2 && (
        <div className="card-glass card-long fade-in">
          <h1 className="pink-text title-font" style={{fontSize: '2.5rem'}}>For My Best Girl💕</h1>
          <p style={{color: '#A1887F', letterSpacing: '1px'}}>Cantika Bunga Anatasya</p>
          
          <div className="scrollable-content body-font">
            <p>Halooo g perlu perkenalan kali yakk udah kenal wkwkwkwk tapi perkenalan dikit gpp lah hehe, so perkenallkan nama ku Yusril Yudistira atau biasa di panggil dis, yudis, yusril (only my mom), dan sayang/cinta (only acayy hehe) ingin sedikit bercerita tentang bagaimana dari pertama kali ketemu tacca sampai sekarang. So, mari langsung saja</p>
            <p>Pertama kali bisa ketemu acay itu pas aku iseng main roblox yang mana aku lagi pengen banget bisa e-dash dan aku comment in public "we pinjam ps nya dong mo belajar e-dash" dan disitu ternyata ada yang mau minjemin dan itu si "aul" dan ada lagi satu yang ikut dan itu "jay a.s (wahyu)" nah dari situ lah kita mulai deket di ps belajar e-dash, e-hop, infinite slide. Nah disitu juga karena suara voice robloxnya ga jelas dan kecil banget jadi pindah ke discord disitu aku gak tau discord tu makenya gimana di ajarin lah sm mereka berdua wkwkwk disitu masih belum ketemu acay masih main ber 3.</p>
            <p>Pas bangetnya itu kalo ga salah ada acay masuk ngeliat kita ber 3 belajar di ps nya "aul" nah disitu aku ga tau itu siapa yaudah cuek aja karna aku juga ga terlalu apa kan cuman mau belajar e-dash doang, terus karna udah deket kan di ajak lah kami berdua (i sama jay) sama si "aul" buat join server nya yang lama ternyata ada tacca karna belum dekat dan baru masuk aku ngga terlalu sokab lah juga kalo lagi ngobrol aku lietin dulu bahas apa kalo aku ngerti aku nimbrung kalo ngga yaudah nyimak wkwkwk.</p>
            <p>Nah gara-gara mada 2anomali itukan kita jadi buat server sendiri ber4 terus kita di cengin terus padahal gada angin gada hujan, badai tiba-tiba di cengin aku g tau apa-apa sumpah tiba-tiba di cengin, like why all of a sudden di cengin kan kita diem anteng gada ngapa-ngapain nah ternyata dari kita di cengin jadi deket tapi acay masih stecu stecu.</p>
            <p>Nah ternyata disitu yaudah atuh aku mah gapapa tapi takutnya acay ga suka risih atuh di cengin sama aing mah kita juga ngga dekat kemarin cuman sebatas chat di discord sama mabar kalo aul ngajak, karena terus di cengin ngerasa acay fine aja ga risih (ga tau ya cuman memperkirakan saja) ku coba lah deketin acay dan acay nyaman aja its okey cuman kita canggung banget gada pembahasan kalo voice kalo ngetik yapping bngt [LOL]. Kita juga jadi sering mabar dan sampe bikin trend roblox mulu salah satunya fyp tapi acay hapus...😓</p>
            <p>Nah abis itu kan aku jadi makin ugal-ugalan banget niatnya mau buat acay suka juga ternyata akunya yang kecintaan mana ugal-ugalan banget wkwwkk. Karna makin deket kita juga jadi sering chat-an sampe mutualan ig tiktok wa wkwkw semuanya sering juga telponan tapi divoice discord bukan call wa huhu lebih nyaman di dc sih emang tapi gapapa asal sama acay ajaaaa hehe.</p>
            <p>Kemarin kita sering banget mabar ya chat-an voice juga, sekarang jadi ngga lagi karena acay lagi sibuk bangettttt bangetnya tu gini "BANGETTTTTTTTTTT" sekolah, main ama temen, menyikir tempat kuliah, jurusan, beasiswa, ekskulnya (paskib), les juga, terakhir pr sama mapelnyaaaaa apa lagi kalo mtk sama apa biologi ya lupa aku ruwet banget acayy sampe nangis, huhu kaciannnn acayyy semangat yaaa walopun capek tetap semangat pasti kebayar kok nanti jerih payah sama lelahnya acay pas lulus nanti sabar ya acayy sayangg semangat terusss no no nyerah okeyy ingat acay mau kemana impian acayy apa cita-cita acayy apaa okeee!!!</p>
            <p>Lanjut disini singkat aja lah diatas yapping banget aku, jujur capek ngetiknya panjang banget wkwkwk yapping bngt aku ya, btw aku nyiapinya dari selesai subuhan tadi hehe, tadi istirahat kok jam 8.50an apa 40an sampe jam 9.berapa tadi lupa ini lanjut lagi wkwkwk maaf yaa kalo terlalu yapping akunya, akunya cuman pengen ngungkapin ajaaa tacca itu best banget pokonya jadi cewe selalu dengerin aku ngomong loohhhh, ngobrol sm acayy seru bangettt apa lagi kalo cerita keseharian acayy sm cerita tentang reels yang acayy kirim.</p>
            <p>Reels ku bucin bngt jarang bngt ada jokes kalo pun ada paling cringe, aku juga jadi makin pd gara-gara acayy lohh sebelumnya aku ga terlalu suka foto atau foto-foto estetik paling kalo pun mau aku pasti malu lsg stop g want lanjut foto lagi lsg pergi aja, kan aku sering kirim foto aku ke acayy terus acayy ngomong ganteng, cocok, bgs, dsb. Aku jadi makin pd buat foto walopun masih rada maluu tapi aku jdi termotivasi berani karena acay juga selalu nanggepin foto aku gimana gimini begitu harus begini biar baguss aku suka kalo aku di koreksi git biar aku tau loh letak kesalahannya dan apa yang harus diubahh.</p>
            <p>Makasih yaa acayyyy udah mau deket sm akuu dan mau dengarin yapping aku teruss mabar sm voice aku jugaa sm acay tu seru BANGETT SUMPAH SESERU ITUU ASIKK BNGT SUKA SUKA SUKA BANGETT APA LAGI PAS MABAR TERAKHIR ITU YANG AKU JATOH MULU WKWWKWKWKWKW, jujur aku suka banget dengerin suara ketawa acayy kek bahagia aja gitu jarang juga enak dengarnya suara ketawa acayy bagus, yah kurang lebihnya seperti sekian dari Yusril Yudistira ini ya Acayy ILYSM ACAYY🩷</p>
          </div>

          <button className="btn-main body-font" onClick={() => setStep(3)}>
            Lanjut Terakhir 💕
          </button>
        </div>
      )}

      {/* --- PAGE 3 --- */}
      {step === 3 && (
        <div className="final-screen fade-in">
          {hearts.map((h) => (
            <span key={h.id} className="falling-petal" style={{ 
              left: `${h.left}vw`, animationDuration: `${h.duration}s`, 
              animationDelay: `${h.delay}s`, fontSize: `${h.size}px` 
            }}>🌸</span>
          ))}

          <div className="content-wrapper">
            <h1 className="pink-text title-font" style={{fontSize: '3.5rem', marginBottom: '30px'}}>For You🩷</h1>

            <div className="video-frame">
              <video autoPlay loop muted playsInline>
                <source src="/bunga.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="photo-grid">
              {photos.map((src, index) => (
                <div key={index} className="photo-item">
                  <img src={src} alt={`Kenangan ${index + 1}`} />
                </div>
              ))}
            </div>

            <div className="quote-card fade-in">
              <div className="quote-icon">“</div>
              <p className="quote-text body-font">
                "Semangat terus ya tacca, jangan nyerah. Ngeluh gpp tapi jangan nyerah, capek boleh tapi jangan stop, semangat teruss cintaa, ILYSM SAYANG I HOPE THE BEST FOR U! 😙💕"
              </p>
              <p className="signature title-font">— Dis</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;