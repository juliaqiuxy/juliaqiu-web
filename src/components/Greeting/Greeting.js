import React from 'react';
import styled from 'styled-components';
import chroma from 'chroma-js';
import Tooltip from '@rc-component/tooltip';

import XIcon from './images/x.svg';
import NetflixIcon from './images/netflix.svg';

const gradient = chroma
  .scale(['#006AFF', '#00ADBB', '#E50914'])
  .mode('lch')
  .colors(10);

const reversedGradient = chroma
  .scale(['#E50914', '#00ADBB', '#006AFF'])
  .mode('lch')
  .colors(10);

const gradientKeyframeRules = [
  ...gradient.map(
    (color, ii) => `
    ${ii * 5}% {
      background-image: 
        linear-gradient(to right, ${color} 50%, transparent 50%), 
        linear-gradient(to right, ${color} 50%, transparent 50%), 
        linear-gradient(to bottom, ${color} 50%, transparent 50%), 
        linear-gradient(to bottom, ${color} 50%, transparent 50%);
    }
  `,
  ),
  ...reversedGradient.map(
    (color, ii) => `
  ${ii * 5 + 50}% {
    background-image: 
      linear-gradient(to right, ${color} 50%, transparent 50%), 
      linear-gradient(to right, ${color} 50%, transparent 50%), 
      linear-gradient(to bottom, ${color} 50%, transparent 50%), 
      linear-gradient(to bottom, ${color} 50%, transparent 50%);
  }
`,
  ),
];

const Container = styled.div`
  margin-top: 2pc;
  margin-bottom: 62px;
  background-color: var(--juliadev-bg-overlay);

  @media only screen and (min-width: 768px) {
    margin: 1pc;
    margin-bottom: 6pc;
  }

  svg {
    height: 24px;
    position: relative;
    top: 4px;
  }
`;

const DashedRotatedContainer = styled.div`
  background-image: linear-gradient(
      to right,
      ${gradient[0]} 50%,
      transparent 50%
    ),
    linear-gradient(to right, ${gradient[0]} 50%, transparent 50%),
    linear-gradient(to bottom, ${gradient[0]} 50%, transparent 50%),
    linear-gradient(to bottom, ${gradient[0]} 50%, transparent 50%);
  background-position: left top, left bottom, left top, right top;
  background-repeat: repeat-x, repeat-x, repeat-y, repeat-y;
  background-size: 20px 1px, 20px 1px, 1px 20px, 1px 20px;

  padding: 16px;

  animation-name: borderColor;
  animation-duration: 20s;
  animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
  animation-iteration-count: infinite;
  animation-direction: alternate;

  @media only screen and (min-width: 768px) {
    transform: rotate(-2deg);
    padding: 3pc;
  }

  @keyframes borderColor {
    ${gradientKeyframeRules.join('\n')}
  }
`;

const GreetingText = styled.p`
  font-size: 22px;
  color: var(--juliadev-fg);

  :first-of-type {
    margin-top: 0;
  }

  :last-of-type {
    margin-bottom: 0;
  }

  @media only screen and (min-width: 768px) {
    font-size: 24px;
    color: var(--juliadev-fg);
  }
`;

const XAnchor = styled.a`
  color: var(--juliadev-fg);
  text-decoration: underline;
`;

const NetflixAnchor = styled.a`
  color: #e50914;
  text-decoration: underline;
`;

const CountriesLink = styled.a`
  color: var(--juliadev-fg);
  text-decoration: underline;
  cursor: pointer;
`;

const CountryLink = styled.a`
  color: var(--juliadev-fg);
  cursor: pointer;
`;

const UpcomingCountryLink = styled(CountryLink)`
  filter: grayscale(100%);
  opacity: 0.9;
`;

const CountriesName = styled.span`
  color: #fff;
  font-size: 14px;
`;

const CompanyLogoWrapper = styled.span`
  margin-right: 6px;
`;

const Greeting = () => (
  <Container>
    <DashedRotatedContainer>
      <GreetingText>
        Hi, I’m Julia, an engineering leader based in San Francisco. I’m
        passionate about building products from the ground up and exploring
        what’s possible with emerging technologies.
      </GreetingText>
      <GreetingText>
        At
        {' '}
        <NetflixAnchor
          href="https://www.netflix.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <CompanyLogoWrapper>
            <NetflixIcon />
          </CompanyLogoWrapper>
          Netflix
        </NetflixAnchor>
        {', '}
        I lead a hybrid product and platform engineering team focused on
        building agentic systems and reimagining how humans and agents work
        together to deliver localized experiences at a global scale.
      </GreetingText>
      <GreetingText>
        Previously at Netflix, I was the engineering lead for
        {' '}
        <a
          href="https://www.netflix.com/tudum"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tudum
        </a>
        {' and '}
        <a
          href="https://www.netflix.com/house"
          target="_blank"
          rel="noopener noreferrer"
        >
          Netflix House
        </a>
        , both of which I helped build from the ground up.
      </GreetingText>
      <GreetingText>
        I’m most energized by uncharted territory, where the problems are
        complex, the possibilities are wide open and we have the opportunity to
        build something fundamentally different.
      </GreetingText>

      <GreetingText>
        Outside of work, my partner,
        {' '}
        <a
          href="https://jakemurzy.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Jake Murzy
        </a>
        {' '}
        and I contribute to open source projects, wine tasting, snowboarding,
        ice skating, surfing Linda Mar, sailing, golfing and traveling the
        world.
        {' '}
        <strong>Fun fact:</strong>
        {' '}
        So far we’ve made it to
        {' '}

        <Tooltip
          placement="top"
          trigger={['hover']}
          overlay={(
            <>
              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Austria</CountriesName>}>
                <CountryLink>🇦🇹</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Australia</CountriesName>}>
                <CountryLink>🇦🇺</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Belgium</CountriesName>}>
                <CountryLink>🇧🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Canada</CountriesName>}>
                <CountryLink>🇨🇦</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>China</CountriesName>}>
                <CountryLink>🇨🇳</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Croatia</CountriesName>}>
                <CountryLink>🇭🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Czech Republic</CountriesName>}>
                <CountryLink>🇨🇿</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Denmark</CountriesName>}>
                <CountryLink>🇩🇰</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Estonia</CountriesName>}>
                <CountryLink>🇪🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Finland</CountriesName>}>
                <CountryLink>🇫🇮</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>France</CountriesName>}>
                <CountryLink>🇫🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Germany</CountriesName>}>
                <CountryLink>🇩🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Greece</CountriesName>}>
                <CountryLink>🇬🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Hong Kong</CountriesName>}>
                <CountryLink>🇭🇰</CountryLink>
              </Tooltip>

              <br />

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Hungary</CountriesName>}>
                <CountryLink>🇭🇺</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Indonesia</CountriesName>}>
                <CountryLink>🇮🇩</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Ireland</CountriesName>}>
                <CountryLink>🇮🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Italy</CountriesName>}>
                <CountryLink>🇮🇹</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Japan</CountriesName>}>
                <CountryLink>🇯🇵</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Latvia</CountriesName>}>
                <CountryLink>🇱🇻</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Macao</CountriesName>}>
                <CountryLink>🇲🇴</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Malaysia</CountriesName>}>
                <CountryLink>🇲🇾</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Mexico</CountriesName>}>
                <CountryLink>🇲🇽</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Netherlands</CountriesName>}>
                <CountryLink>🇳🇱</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>New Zealand</CountriesName>}>
                <CountryLink>🇳🇿</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Norway</CountriesName>}>
                <CountryLink>🇳🇴</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Philippines</CountriesName>}>
                <CountryLink>🇵🇭</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Poland</CountriesName>}>
                <CountryLink>🇵🇱</CountryLink>
              </Tooltip>

              <br />

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Portugal</CountriesName>}>
                <CountryLink>🇵🇹</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Scotland</CountriesName>}>
                <CountryLink>🏴󠁧󠁢󠁳󠁣󠁴󠁿</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Singapore</CountriesName>}>
                <CountryLink>🇸🇬</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>South Korea</CountriesName>}>
                <CountryLink>🇰🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Spain</CountriesName>}>
                <CountryLink>🇪🇸</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Sweden</CountriesName>}>
                <CountryLink>🇸🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Switzerland</CountriesName>}>
                <CountryLink>🇨🇭</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Taiwan</CountriesName>}>
                <CountryLink>🇹🇼</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Thailand</CountriesName>}>
                <CountryLink>🇹🇭</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Turkey</CountriesName>}>
                <CountryLink>🇹🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>United States</CountriesName>}>
                <CountryLink>🇺🇸</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>United Arab Emirates</CountriesName>}>
                <CountryLink>🇦🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>United Kingdom</CountriesName>}>
                <CountryLink>🇬🇧</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Vietnam</CountriesName>}>
                <CountryLink>🇻🇳</CountryLink>
              </Tooltip>

              <br />

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Panama (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇵🇦</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Brazil (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇧🇷</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Argentina (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇦🇷</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Chile (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇨🇱</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Peru (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇵🇪</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>El Salvador (Summer 2027)</CountriesName>}>
                <UpcomingCountryLink>🇸🇻</UpcomingCountryLink>
              </Tooltip>
            </>
          )}
        >
          <CountriesLink href="#">48+ countries</CountriesLink>
        </Tooltip>
        {' '}
        together and stopped by
        {' '}
        <Tooltip
          placement="top"
          trigger={['hover']}
          overlay={(
            <>
              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Los Angeles, New York, Los Gatos</CountriesName>}>
                <CountryLink>🇺🇸</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Amsterdam</CountriesName>}>
                <CountryLink>🇳🇱</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>London</CountriesName>}>
                <CountryLink>🇬🇧</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Rome</CountriesName>}>
                <CountryLink>🇮🇹</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Singapore</CountriesName>}>
                <CountryLink>🇸🇬</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Taipei</CountriesName>}>
                <CountryLink>🇹🇼</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Paris</CountriesName>}>
                <CountryLink>🇫🇷</CountryLink>
              </Tooltip>

              <br />

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Madrid</CountriesName>}>
                <CountryLink>🇪🇸</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Berlin</CountriesName>}>
                <CountryLink>🇩🇪</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Seoul</CountriesName>}>
                <CountryLink>🇰🇷</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Tokyo</CountriesName>}>
                <CountryLink>🇯🇵</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Sydney</CountriesName>}>
                <CountryLink>🇦🇺</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Jakarta</CountriesName>}>
                <CountryLink>🇮🇩</CountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Manila</CountriesName>}>
                <CountryLink>🇵🇭</CountryLink>
              </Tooltip>

              <br />

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Copenhagen (Winter 2026)</CountriesName>}>
                <UpcomingCountryLink>🇩🇰</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Helsinki (Winter 2026)</CountriesName>}>
                <UpcomingCountryLink>🇫🇮</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Stockholm (Winter 2026)</CountriesName>}>
                <UpcomingCountryLink>🇸🇪</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Mexico City (Winter 2026)</CountriesName>}>
                <UpcomingCountryLink>🇲🇽</UpcomingCountryLink>
              </Tooltip>

              <Tooltip placement="top" trigger={['hover']} overlay={<CountriesName>Buenos Aires (Winter 2026)</CountriesName>}>
                <UpcomingCountryLink>🇦🇷</UpcomingCountryLink>
              </Tooltip>
            </>
          )}
        >
          <CountriesLink href="#">21 different Netflix offices</CountriesLink>
        </Tooltip>
        {' '}
        along the way.
      </GreetingText>

      <GreetingText>
        You can also catch me rambling on
        {' '}
        <XAnchor
          href="https://x.com/juliaqiuxy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <CompanyLogoWrapper>
            <XIcon />
          </CompanyLogoWrapper>
          X
        </XAnchor>
        .
      </GreetingText>

      <GreetingText>— Julia</GreetingText>
    </DashedRotatedContainer>
  </Container>
);

export default Greeting;
