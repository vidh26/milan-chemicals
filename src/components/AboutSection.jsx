
const AboutSection = () => {
  return (
    <section
      id="about"
      style={{
        width: '100%',
        padding: '70px 20px',
        background: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          alignItems: 'center',
          gap: '45px',
        }}
      >

        {/* Factory Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '25px',
          }}
        >
          <img
            src="public/Blue-Toned.png"
            alt="Milan Chemicals manufacturing facility"
            style={{
              display: 'block',
              width: '100%',
              aspectRatio: '4 / 3',
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '12px',
              filter: 'saturate(0.85)',
              transform: 'none',
              transition: 'none',
              animation: 'none',
            }}
          />

          {/* Experience Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '15px 22px',
              background: '#ffffff',
              border: '1px solid #eeeeee',
              borderRadius: '10px',
              boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
            }}
          >
            <span
              style={{
                fontSize: '36px',
                fontWeight: 800,
                color: 'var(--color-primary)',
              }}
            >
              30+
            </span>

            <span
              style={{
                fontSize: '13px',
                lineHeight: 1.5,
                fontWeight: 600,
                color: '#333333',
              }}
            >
              Years of
              <br />
              Excellence
            </span>
          </div>
        </div>

        {/* About Content */}
        <div>

          <span
            style={{
              display: 'inline-block',
              marginBottom: '15px',
              color: 'var(--color-primary)',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '1.5px',
            }}
          >
            ABOUT US
          </span>

          <h2
            style={{
              margin: '0 0 22px',
              color: '#252525',
              fontSize: 'clamp(29px, 3vw, 42px)',
              lineHeight: 1.2,
              fontWeight: 700,
            }}
          >
            Trusted Manufacturing Partner Since 1992
          </h2>

          <p style={paragraphStyle}>
            Established in 1992, MILAN CHEMICALS has grown into
            a reliable manufacturer of Specialty Chemicals and
            Pharmaceutical Intermediates, serving customers across
            diverse industries. With over three decades of experience,
            we have built our reputation on quality, consistency,
            innovation, and customer trust.
          </p>

          <p style={paragraphStyle}>
            Our manufacturing expertise, technical knowledge, and
            commitment to excellence enable us to deliver products
            that meet the highest industry standards. We continuously
            invest in advanced technologies, process optimization,
            and quality systems to provide dependable solutions to
            our customers worldwide.
          </p>

          <p style={paragraphStyle}>
            At MILAN CHEMICALS, we believe that long-term partnerships
            are built through integrity, reliability and a relentless
            focus on customer satisfaction.
          </p>

          <div
            style={{
              marginTop: '22px',
              paddingLeft: '16px',
              borderLeft: '3px solid var(--color-primary)',
              color: 'var(--color-primary)',
              fontSize: '15px',
              fontWeight: 600,
              fontStyle: 'italic',
              lineHeight: 1.8,
            }}
          >
            Manufacturing Excellence in Specialty Chemicals &
            Pharmaceutical Intermediates Since 1992.
          </div>

        </div>
      </div>
    </section>
  );
};

const paragraphStyle = {
  margin: '0 0 17px',
  color: '#626262',
  fontSize: '15px',
  lineHeight: 1.9,
};

export default AboutSection;
