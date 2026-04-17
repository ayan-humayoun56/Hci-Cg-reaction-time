import React, { useState, useEffect, useRef, useCallback } from 'react';
import TrafficLights from './TrafficLights';
import StatusBadge from './StatusBadge';
import ReadyDisplay from './ReadyDisplay';
import CountdownDisplay from './CountdownDisplay';
import StimulusDisplay from './StimulusDisplay';
import FeedbackDisplay from './FeedbackDisplay';
import SummaryStats from './SummaryStats';
import ResponseButton from './ResponseButton';

// Constants
const PHASES = {
  READY: 'READY',
  COUNTDOWN: 'COUNTDOWN',
  RESPOND: 'RESPOND',
  FEEDBACK: 'FEEDBACK',
  COMPLETED: 'COMPLETED',
};

const PHASE_STATUS = {
  READY: 'READY',
  COUNTDOWN: 'WAITING',
  RESPOND: 'RESPOND',
  FEEDBACK: 'FEEDBACK',
  COMPLETED: 'COMPLETED',
};

const ALPHABET = 'BCEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const DIGITS = '0123456789'.split('');

const ReactionTimeLab = () => {
  const [phase, setPhase] = useState(PHASES.READY);
  const [trialNumber, setTrialNumber] = useState(1);
  const [stimulus, setStimulus] = useState(null);
  const [stimulusType, setStimulusType] = useState(null);
  const [countdownValue, setCountdownValue] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [trialResults, setTrialResults] = useState([]);
  const [sessionStarted, setSessionStarted] = useState(false);

  const stimulusStartTimeRef = useRef(null);
  const countdownTimeoutRef = useRef(null);
  const feedbackTimeoutRef = useRef(null);
  const phaseRef = useRef(phase);
  const trialNumberRef = useRef(trialNumber);
  const stimulusRef = useRef(null);
  const stimulusTypeRef = useRef(null);
  const sessionStartedRef = useRef(false);

  // Keep refs in sync with state
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    trialNumberRef.current = trialNumber;
  }, [trialNumber]);

  useEffect(() => {
    stimulusRef.current = stimulus;
  }, [stimulus]);

  useEffect(() => {
    stimulusTypeRef.current = stimulusType;
  }, [stimulusType]);

  useEffect(() => {
    sessionStartedRef.current = sessionStarted;
  }, [sessionStarted]);

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      if (countdownTimeoutRef.current) clearTimeout(countdownTimeoutRef.current);
      if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    };
  }, []);

  const generateStimulus = useCallback(() => {
    const typeChoice = Math.random() < 0.5 ? 'letter' : 'digit';
    let selectedStimulus;

    if (typeChoice === 'letter') {
      selectedStimulus = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    } else {
      selectedStimulus = DIGITS[Math.floor(Math.random() * DIGITS.length)];
    }

    return { stim: selectedStimulus, type: typeChoice };
  }, []);

  const startRespond = useCallback(() => {
    const { stim, type } = generateStimulus();
    setStimulus(stim);
    setStimulusType(type);
    setPhase(PHASES.RESPOND);
    stimulusStartTimeRef.current = Date.now();
  }, [generateStimulus]);

  const startCountdown = useCallback(() => {
    setPhase(PHASES.COUNTDOWN);
    let currentCount = 3;

    const showCountdown = () => {
      setCountdownValue(currentCount);
      currentCount--;

      if (currentCount >= 0) {
        countdownTimeoutRef.current = setTimeout(showCountdown, 800);
      } else {
        setCountdownValue('Go!');
        countdownTimeoutRef.current = setTimeout(() => {
          setCountdownValue(null);
          startRespond();
        }, 400);
      }
    };

    showCountdown();
  }, [startRespond]);

  const handleResponse = useCallback(
    (keyPressed) => {
      if (phaseRef.current !== PHASES.RESPOND) return;

      const rt = Date.now() - stimulusStartTimeRef.current;
      const isCorrect =
        (stimulusTypeRef.current === 'letter' && keyPressed === 'a') ||
        (stimulusTypeRef.current === 'digit' && keyPressed === 'd');

      setPhase(PHASES.FEEDBACK);
      setFeedback({
        correct: isCorrect,
        rt,
      });

      setTrialResults((prev) => [
        ...prev,
        {
          stimulus: stimulusRef.current,
          stimulusType: stimulusTypeRef.current,
          keyPressed,
          correct: isCorrect,
          rt,
        },
      ]);

      feedbackTimeoutRef.current = setTimeout(() => {
        if (trialNumberRef.current >= 10) {
          setPhase(PHASES.COMPLETED);
          setFeedback(null);
          setSessionStarted(false);
        } else {
          setTrialNumber((prev) => prev + 1);
          setStimulus(null);
          setStimulusType(null);
          setFeedback(null);
          countdownTimeoutRef.current = setTimeout(() => {
            startCountdown();
          }, 100);
        }
      }, 900);
    },
    [startCountdown]
  );

  const handleKeyDown = useCallback(
    (event) => {
      if (event.code === 'Space') {
        event.preventDefault();
        if (phaseRef.current === PHASES.READY && !sessionStartedRef.current) {
          setSessionStarted(true);
          startCountdown();
        }
      } else if (event.key.toLowerCase() === 'a') {
        event.preventDefault();
        handleResponse('a');
      } else if (event.key.toLowerCase() === 'd') {
        event.preventDefault();
        handleResponse('d');
      }
    },
    [startCountdown, handleResponse]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const handleButtonClick = useCallback(
    (keyPressed) => {
      if (phaseRef.current === PHASES.RESPOND) {
        handleResponse(keyPressed);
      }
    },
    [handleResponse]
  );

  const computeStats = () => {
    if (trialResults.length === 0) {
      return {
        averageRt: 0,
        fastestRt: 0,
        slowestRt: 0,
        accuracy: 0,
        totalCorrect: 0,
      };
    }

    const rts = trialResults.map((r) => r.rt);
    const correct = trialResults.filter((r) => r.correct).length;

    return {
      averageRt: Math.round(rts.reduce((a, b) => a + b, 0) / rts.length),
      fastestRt: Math.min(...rts),
      slowestRt: Math.max(...rts),
      accuracy: ((correct / trialResults.length) * 100).toFixed(1),
      totalCorrect: correct,
    };
  };

  const stats = computeStats();
  const isRespondPhase = phase === PHASES.RESPOND;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fc 0%, #f0f2fa 100%)',
        padding: '50px 24px',
      }}
    >
      <div style={{ width: '100%', maxWidth: '880px' }}>
        {/* Title */}
        <h1
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '42px',
            fontWeight: '700',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #1a1a3e 0%, #3d4a6b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '8px',
            letterSpacing: '-1px',
            lineHeight: 1.15,
            margin: 0,
            marginBottom: '8px',
          }}
        >
          Reaction Time Lab
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '13px',
            textAlign: 'center',
            color: '#82828e',
            marginBottom: '38px',
            lineHeight: 1.65,
            fontWeight: '400',
            letterSpacing: '0.2px',
            margin: 0,
            marginBottom: '38px',
          }}
        >
          This lab demonstrates human perception, cognition, and motor speed by timing your responses.
        </p>

        {/* Stimulus Window Card */}
        <div
          style={{
            border: '2px solid #d0d8eb',
            borderRadius: '18px',
            overflow: 'hidden',
            background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9fd 100%)',
            marginBottom: '28px',
            boxShadow: '0 4px 12px rgba(61, 74, 107, 0.08)',
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              background: 'linear-gradient(90deg, #eff2fb 0%, #f5f0f9 100%)',
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid #e5ebf8',
              minHeight: '50px',
            }}
          >
            <TrafficLights />
            <span
              style={{
                fontFamily: 'Courier New, monospace',
                fontSize: '10px',
                color: '#7a7f97',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                flex: 1,
                marginLeft: '18px',
                fontWeight: '600',
              }}
            >
              STIMULUS WINDOW
            </span>
            <StatusBadge status={PHASE_STATUS[phase]} />
          </div>

          {/* Content Area */}
          <div
            style={{
              backgroundImage: `
                linear-gradient(0deg, rgba(93, 110, 148, 0.08) 1px, transparent 1px),
                linear-gradient(90deg, rgba(93, 110, 148, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: '32px 32px',
              backgroundColor: '#fafbfd',
              height: '380px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {phase === PHASES.READY && <ReadyDisplay />}
            {phase === PHASES.COUNTDOWN && countdownValue && <CountdownDisplay value={countdownValue} />}
            {phase === PHASES.RESPOND && stimulus && <StimulusDisplay stimulus={stimulus} />}
            {phase === PHASES.FEEDBACK && feedback && (
              <FeedbackDisplay correct={feedback.correct} rt={feedback.rt} />
            )}
            {phase === PHASES.COMPLETED && (
              <div
                style={{
                  background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9fd 100%)',
                  padding: '40px 36px',
                }}
              >
                <SummaryStats stats={stats} />
              </div>
            )}
          </div>
        </div>

        {/* Trial Counter */}
        <div
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '12px',
            textAlign: 'center',
            color: '#8590a8',
            marginBottom: '32px',
            fontWeight: '600',
            letterSpacing: '0.3px',
          }}
        >
          Trial {trialNumber} / 10
        </div>

        {/* Response Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '38px',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ResponseButton
            label="A"
            sublabel="ALPHABET"
            onClick={() => handleButtonClick('a')}
            isActive={isRespondPhase}
          />
          <ResponseButton
            label="D"
            sublabel="DIGIT"
            onClick={() => handleButtonClick('d')}
            isActive={isRespondPhase}
          />
        </div>
      </div>
    </div>
  );
};

export default ReactionTimeLab;
