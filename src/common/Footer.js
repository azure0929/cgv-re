import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import qr from "@/assets/qr.png";
import "@/scss/Footer.scss";

const groupLinks = [
  { label: "CJ주식회사", url: "https://www.cj.net/" },
  { label: "CJ ENM", url: "https://www.cjenm.com/ko/" },
  { label: "CJ올리브영", url: "https://www.oliveyoung.co.kr/" },
  { label: "CGV", url: "https://www.cgv.co.kr/" },
];

function Footer() {
  const [selectedUrl, setSelectedUrl] = useState("");

  const openSelectedSite = () => {
    if (!selectedUrl) return;
    window.open(selectedUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <Link aria-label="CGV 홈" className="footer-brand" to="/">
            <img alt="" src={logo} />
            <span>culture<span>plex</span></span>
          </Link>
          <p>영화가 시작되는 순간, 오늘의 취향도 시작됩니다.</p>
        </div>
        <nav aria-label="서비스 정보" className="footer-links">
          <a href="https://www.cgv.co.kr/" rel="noreferrer" target="_blank">
            CGV 공식 사이트
          </a>
          <Link to="/making">예매 체험</Link>
          <a href="https://www.cgv.co.kr/" rel="noreferrer" target="_blank">
            이용 안내
          </a>
          <a href="https://www.cgv.co.kr/" rel="noreferrer" target="_blank">
            개인정보 처리방침
          </a>
        </nav>
        <div className="footer-bottom">
          <p>
            <strong>포트폴리오 프로젝트</strong>
            <span>상영 정보·예매·결제 기능은 데모 데이터로 동작합니다.</span>
            <small>© 2026 CGV Renewal Concept. Not affiliated with CJ CGV.</small>
          </p>
          <div className="footer-tools">
            <div className="family-select">
              <label className="sr-only" htmlFor="family-site">
                관련 사이트 선택
              </label>
              <select
                id="family-site"
                onChange={(event) => setSelectedUrl(event.target.value)}
                value={selectedUrl}
              >
                <option value="">관련 사이트</option>
                {groupLinks.map((site) => (
                  <option key={site.url} value={site.url}>
                    {site.label}
                  </option>
                ))}
              </select>
              <button
                aria-label="선택한 관련 사이트 새 창으로 열기"
                disabled={!selectedUrl}
                onClick={openSelectedSite}
                type="button"
              >
                이동
              </button>
            </div>
            <a
              aria-label="모바일에서 QR 코드 이미지 보기"
              className="footer-qr"
              href="https://www.cgv.co.kr/"
              rel="noreferrer"
              target="_blank"
            >
              <img alt="" loading="lazy" src={qr} />
              <span>CGV 앱 둘러보기</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
