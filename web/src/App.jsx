import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Phone, PhoneCall, Users, Copy, Check, X } from 'lucide-react';
import Header from './components/Header';
import LobbyScreen from './components/LobbyScreen';
import CardDeckCarousel from './components/CardDeckCarousel';
import ReactionBar from './components/ReactionBar';
import ClosingScreen from './components/ClosingScreen';
import LegalModal from './components/LegalModal';
import { buildSession, MOOD_PACKS, getAnotherVoteCard } from './utils/engine';
import { multiplayerSync } from './utils/peer';
import { playClickSound, playReactionSound, playCardSlideSound, playChimeSound } from './utils/audio';
import { triggerHaptic } from './utils/haptics';

export default function App() {
  const [screen, setScreen] = useState('LOBBY'); // Use setup forms as the initial experience
  const [roomCode, setRoomCode] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('IDLE');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Player Names
  const [hostName, setHostName] = useState(() => localStorage.getItem('between_host_name') || localStorage.getItem('between_user_name') || 'Partner 1');
  const [guestName, setGuestName] = useState(() => localStorage.getItem('between_guest_name') || 'Partner 2');

  // Theme: 'tabletop' (Light / Tabletop Day) | 'candlelight' (Dark / Midnight Candlelight)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('between_theme');
    if (saved === 'dark' || saved === 'candlelight') {
      return 'candlelight';
    }
    return 'tabletop';
  });

  const [relationshipType, setRelationshipType] = useState('COUPLE');
  const [moodPack, setMoodPack] = useState('CLASSIC');
  const [sessionLength, setSessionLength] = useState('TWENTY_CARDS');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTurn, setCurrentTurn] = useState('host'); // 'host' | 'guest'
  const [bookmarkedMoments, setBookmarkedMoments] = useState([]);
  const [cardVotes, setCardVotes] = useState({});
  const [floatingReactions, setFloatingReactions] = useState([]);
  const [partnerReactionPill, setPartnerReactionPill] = useState(null);

  // Auto-dismiss partner reaction pill banner after 2.8s
  useEffect(() => {
    if (!partnerReactionPill) return;
    const timer = setTimeout(() => {
      setPartnerReactionPill(null);
    }, 2800);
    return () => clearTimeout(timer);
  }, [partnerReactionPill]);

  // Wildcard and Appreciation States
  const [activeWildcardPrompt, setActiveWildcardPrompt] = useState(null);
  const [myAppreciationNote, setMyAppreciationNote] = useState('');
  const [peerAppreciationNote, setPeerAppreciationNote] = useState('');

  // Toast message
  const [toastMessage, setToastMessage] = useState(null);

  // Legal / Privacy Policy Modal State
  const [showLegalModal, setShowLegalModal] = useState(false);

  // Optional Voice Call State
  const [callState, setCallState] = useState('IDLE'); // 'IDLE' | 'CALLING' | 'INCOMING' | 'CONNECTED'
  const [incomingCallerName, setIncomingCallerName] = useState('Partner');
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const remoteAudioRef = useRef(null);

  // Voice call duration timer
  useEffect(() => {
    let timer = null;
    if (callState === 'CONNECTED') {
      timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [callState]);

  // Synchronize document theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('between_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'candlelight' ? 'tabletop' : 'candlelight');
  };

  // Keep a ref to current state for peer callbacks
  const stateRef = useRef({
    screen,
    roomCode,
    isHost,
    hostName,
    guestName,
    connectionStatus,
    relationshipType,
    moodPack,
    sessionLength,
    questions,
    currentIndex,
    currentTurn,
    bookmarkedMoments,
    cardVotes
  });

  useEffect(() => {
    stateRef.current = {
      screen,
      roomCode,
      isHost,
      hostName,
      guestName,
      connectionStatus,
      relationshipType,
      moodPack,
      sessionLength,
      questions,
      currentIndex,
      currentTurn,
      bookmarkedMoments,
      cardVotes
    };
  }, [screen, roomCode, isHost, hostName, guestName, connectionStatus, relationshipType, moodPack, sessionLength, questions, currentIndex, currentTurn, bookmarkedMoments, cardVotes]);

  // Floating reaction spawner with organic physics and partner banner
  const spawnReaction = useCallback((emoji, sender, meta = {}) => {
    const isPeer = meta.isPeer ?? (sender !== (stateRef.current.isHost ? 'host' : 'guest'));
    const senderName = meta.senderName || (isPeer
      ? (stateRef.current.isHost ? stateRef.current.guestName : stateRef.current.hostName)
      : (stateRef.current.isHost ? stateRef.current.hostName : stateRef.current.guestName)
    );
    const label = meta.label || '';
    const now = Date.now();

    if (isPeer) {
      setPartnerReactionPill({
        emoji,
        label,
        senderName,
        id: `${now}-${Math.random()}`
      });
    }

    const swayTypes = ['sway-left', 'sway-right', 'sway-center'];
    const particleCount = (meta.combo && meta.combo > 2) ? 2 : 1;
    const newParticles = [];

    for (let i = 0; i < particleCount; i++) {
      const id = `${now}-${Math.random()}-${i}`;
      // Center-weighted natural spread
      const baseX = isPeer ? (48 + (Math.random() * 34 - 17)) : (50 + (Math.random() * 36 - 18));
      const sizePx = Math.floor(32 + Math.random() * 18);
      const sway = swayTypes[Math.floor(Math.random() * swayTypes.length)];
      const delayMs = i * 90;

      newParticles.push({
        id,
        emoji,
        sender,
        senderName,
        isPeer,
        xPos: Math.max(10, Math.min(90, baseX)),
        sizePx,
        sway,
        delayMs
      });

      setTimeout(() => {
        setFloatingReactions(prev => prev.filter(r => r.id !== id));
      }, 3000 + delayMs);
    }

    setFloatingReactions(prev => [...prev.slice(-35), ...newParticles]);
  }, []);

  // Peer Event Handlers
  const handleStatusChange = useCallback((statusData) => {
    if (statusData.status === 'ERROR') {
      setConnectionStatus('ERROR');
      setErrorMessage(statusData.error || 'Connection error. Please try again.');
    } else {
      setConnectionStatus(statusData.status);
      if (statusData.status === 'CONNECTED') {
        setErrorMessage('');
      }
    }

    if (statusData.roomCode) setRoomCode(statusData.roomCode);
    if (typeof statusData.isHost === 'boolean') setIsHost(statusData.isHost);

    if (statusData.myName) {
      if (statusData.isHost) setHostName(statusData.myName);
      else setGuestName(statusData.myName);
    }
    if (statusData.peerName) {
      if (statusData.isHost) setGuestName(statusData.peerName);
      else setHostName(statusData.peerName);
    }

    if (statusData.isHost && statusData.status === 'CONNECTED') {
      const cur = stateRef.current;
      multiplayerSync.syncState({
        screen: cur.screen,
        relationshipType: cur.relationshipType,
        moodPack: cur.moodPack,
        sessionLength: cur.sessionLength,
        questions: cur.questions,
        currentIndex: cur.currentIndex,
        currentTurn: cur.currentTurn,
        bookmarkedMoments: cur.bookmarkedMoments,
        cardVotes: cur.cardVotes,
        hostName: cur.hostName,
        guestName: statusData.peerName || cur.guestName
      });
    }
  }, []);

  const handleStateChange = useCallback((incoming) => {
    if (!incoming) return;

    if (incoming.screen !== undefined && incoming.screen !== stateRef.current.screen) {
      setScreen(incoming.screen);
    }
    if (incoming.relationshipType) setRelationshipType(incoming.relationshipType);
    if (incoming.moodPack) setMoodPack(incoming.moodPack);
    if (incoming.sessionLength) setSessionLength(incoming.sessionLength);
    if (incoming.questions) setQuestions(incoming.questions);
    if (incoming.hostName) setHostName(incoming.hostName);
    if (incoming.guestName) setGuestName(incoming.guestName);

    if (incoming.currentIndex !== undefined && incoming.currentIndex !== stateRef.current.currentIndex) {
      playCardSlideSound();
      triggerHaptic('light');
      setCurrentIndex(incoming.currentIndex);
    }

    if (incoming.wildcardPrompt !== undefined) {
      setActiveWildcardPrompt(incoming.wildcardPrompt);
    }

    if (incoming.cardVotes) {
      setCardVotes(incoming.cardVotes);
    }

    if (incoming.cardVote) {
      const { cardId, voter, pick } = incoming.cardVote;
      if (cardId && voter) {
        setCardVotes(prev => {
          const prevCard = prev[cardId] || {};
          const nextCard = { ...prevCard, [voter]: pick };
          if (nextCard.host && nextCard.guest && !(prevCard.host && prevCard.guest)) {
            if (nextCard.host === nextCard.guest) {
              playReactionSound('🥂');
            } else {
              playChimeSound();
            }
            triggerHaptic('success');
          }
          return { ...prev, [cardId]: nextCard };
        });
      }
    }

    if (incoming.appreciationNote !== undefined) {
      if (incoming.appreciationSender !== (stateRef.current.isHost ? 'host' : 'guest')) {
        setPeerAppreciationNote(incoming.appreciationNote);
      }
    }

    if (incoming.currentTurn !== undefined) {
      setCurrentTurn(incoming.currentTurn);
    }

    if (incoming.bookmarkedMoments) {
      setBookmarkedMoments(incoming.bookmarkedMoments);
    }
  }, []);

  const handleReactionReceived = useCallback((payload) => {
    const emoji = typeof payload === 'object' && payload?.emoji ? payload.emoji : payload;
    const sender = typeof payload === 'object' && payload?.sender ? payload.sender : (stateRef.current.isHost ? 'guest' : 'host');
    const senderName = typeof payload === 'object' && payload?.senderName ? payload.senderName : (stateRef.current.isHost ? stateRef.current.guestName : stateRef.current.hostName);
    const label = typeof payload === 'object' && payload?.label ? payload.label : '';

    spawnReaction(emoji, sender, { senderName, label, isPeer: true });
    playReactionSound(emoji);
    triggerHaptic('pop');
  }, [spawnReaction]);

  // WebRTC Voice Call Handlers
  const handleCallStream = useCallback((stream) => {
    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = stream;
      remoteAudioRef.current.play().catch(e => console.warn('Audio auto-play notice:', e));
    }
  }, []);

  const handleCallState = useCallback((state) => {
    setCallState(state);
    if (state === 'CONNECTED') {
      setToastMessage('Voice call connected 🎙️');
      setTimeout(() => setToastMessage(null), 3000);
      playChimeSound();
      triggerHaptic('success');
    } else if (state === 'IDLE') {
      setIsMuted(false);
      setCallDuration(0);
      if (remoteAudioRef.current) {
        remoteAudioRef.current.srcObject = null;
      }
    } else if (state === 'PERMISSION_DENIED') {
      setToastMessage('Microphone access denied. Check browser permissions.');
      setTimeout(() => setToastMessage(null), 4000);
      setCallState('IDLE');
    } else if (state === 'UNSUPPORTED') {
      setToastMessage('Voice calling is not supported on this browser.');
      setTimeout(() => setToastMessage(null), 3000);
      setCallState('IDLE');
    } else if (state === 'REJECTED') {
      setToastMessage('Call was declined');
      setTimeout(() => setToastMessage(null), 2500);
      setCallState('IDLE');
    }
  }, []);

  const handleIncomingCall = useCallback((info) => {
    const caller = typeof info === 'object' ? (info.callerName || info.name) : info;
    setIncomingCallerName(caller || 'Partner');
    setCallState('INCOMING');
    playChimeSound();
    triggerHaptic('medium');
  }, []);

  const handleStartCall = async () => {
    playClickSound();
    const ok = await multiplayerSync.startVoiceCall();
    if (ok) {
      setCallState('CALLING');
    }
  };

  const handleAcceptCall = async () => {
    playClickSound();
    const ok = await multiplayerSync.acceptVoiceCall();
    if (ok) {
      setCallState('CONNECTED');
    }
  };

  const handleDeclineCall = () => {
    playClickSound();
    multiplayerSync.declineVoiceCall();
    setCallState('IDLE');
  };

  const handleEndCall = () => {
    playClickSound();
    multiplayerSync.endVoiceCall();
    setCallState('IDLE');
    setCallDuration(0);
    setIsMuted(false);
    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = null;
    }
  };

  const handleToggleMute = () => {
    playClickSound();
    const muted = multiplayerSync.toggleMute();
    setIsMuted(muted);
    triggerHaptic('light');
  };

  // Switch Tabletop Deck (Couples, Friends, Deep Dive)
  const handleSwitchRelationship = (newRel) => {
    playCardSlideSound();
    triggerHaptic('medium');
    setRelationshipType(newRel);
    const newDeck = buildSession(newRel, sessionLength, [], moodPack);
    setQuestions(newDeck);
    setCurrentIndex(0);
    setCardVotes({});
    setActiveWildcardPrompt(null);
    if (connectionStatus === 'CONNECTED') {
      multiplayerSync.syncState({
        relationshipType: newRel,
        moodPack,
        questions: newDeck,
        currentIndex: 0,
        cardVotes: {}
      });
    }
  };

  // HOST: Create Room
  const handleCreateRoom = ({ relationshipType: rel, moodPack: mood = 'CLASSIC', sessionLength: len, roomCode: customCode, userName }) => {
    setIsHost(true);
    setErrorMessage('');
    setRelationshipType(rel);
    setMoodPack(mood);
    setSessionLength(len);
    const myName = userName || 'Partner 1';
    setHostName(myName);
    localStorage.setItem('between_host_name', myName);
    localStorage.setItem('between_user_name', myName);

    const initialDeck = buildSession(rel, len, [], mood);
    setQuestions(initialDeck);
    setCurrentIndex(0);
    setCurrentTurn('host');
    setCardVotes({});

    const code = multiplayerSync.initHost({
      roomCode: customCode,
      userName: myName,
      onStatusChange: handleStatusChange,
      onStateChange: handleStateChange,
      onReaction: handleReactionReceived,
      onCallStream: handleCallStream,
      onCallState: handleCallState,
      onIncomingCall: handleIncomingCall,
      onRequestState: () => {
        const cur = stateRef.current;
        multiplayerSync.syncState({
          screen: cur.screen,
          relationshipType: cur.relationshipType,
          moodPack: cur.moodPack,
          sessionLength: cur.sessionLength,
          questions: cur.questions,
          currentIndex: cur.currentIndex,
          currentTurn: cur.currentTurn,
          bookmarkedMoments: cur.bookmarkedMoments,
          cardVotes: cur.cardVotes,
          hostName: cur.hostName,
          guestName: cur.guestName
        });
      }
    });
    setRoomCode(code);
    setConnectionStatus('WAITING_FOR_GUEST');
  };

  // GUEST: Join Room
  const handleJoinRoom = (paramsOrCode) => {
    setIsHost(false);
    setErrorMessage('');
    let code = typeof paramsOrCode === 'string' ? paramsOrCode : (paramsOrCode.roomCode || '');
    let userName = typeof paramsOrCode === 'object' && paramsOrCode.userName ? paramsOrCode.userName : (localStorage.getItem('between_user_name') || 'Partner 2');
    code = code.trim().toUpperCase();
    setRoomCode(code);
    setGuestName(userName);
    localStorage.setItem('between_guest_name', userName);
    localStorage.setItem('between_user_name', userName);
    setConnectionStatus('CONNECTING');

    multiplayerSync.joinRoom({
      roomCode: code,
      userName: userName,
      onStatusChange: handleStatusChange,
      onStateChange: handleStateChange,
      onReaction: handleReactionReceived,
      onCallStream: handleCallStream,
      onCallState: handleCallState,
      onIncomingCall: handleIncomingCall
    });
  };

  // Direct room link join handler
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      const cleanCode = roomParam.trim().toUpperCase();
      if (cleanCode.length >= 3) {
        handleJoinRoom({
          roomCode: cleanCode,
          userName: localStorage.getItem('between_user_name') || 'Partner 2'
        });
      }
    }
  }, []);

  // Start Session (From Host Lobby waiting room)
  const handleStartSession = () => {
    setScreen('SESSION');
    multiplayerSync.syncState({
      screen: 'SESSION',
      relationshipType,
      moodPack,
      sessionLength,
      questions,
      currentIndex: 0,
      currentTurn: 'host',
      bookmarkedMoments: [],
      cardVotes: {},
      hostName,
      guestName
    });
  };

  // Pass Turn
  const handlePassTurn = () => {
    playClickSound();
    triggerHaptic('light');
    const nextTurn = currentTurn === 'host' ? 'guest' : 'host';
    setCurrentTurn(nextTurn);
    multiplayerSync.syncState({ currentTurn: nextTurn });
  };

  // Advance to Next Card
  const handleAdvance = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      const nextTurn = currentTurn === 'host' ? 'guest' : 'host';

      playCardSlideSound();
      triggerHaptic('light');

      setCurrentIndex(nextIndex);
      setCurrentTurn(nextTurn);
      setActiveWildcardPrompt(null);

      multiplayerSync.syncState({
        currentIndex: nextIndex,
        currentTurn: nextTurn,
        wildcardPrompt: null
      });
    } else {
      // Reached End of Session
      setScreen('CLOSING');
      multiplayerSync.syncState({ screen: 'CLOSING' });
    }
  };

  // Previous Card
  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      playCardSlideSound();
      triggerHaptic('light');

      setCurrentIndex(prevIndex);
      setActiveWildcardPrompt(null);

      multiplayerSync.syncState({
        currentIndex: prevIndex,
        wildcardPrompt: null
      });
    }
  };

  // Bookmark Toggle
  const handleToggleBookmark = () => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    let updatedBookmarks;
    const isAlreadyBookmarked = bookmarkedMoments.some(b => b.id === currentQ.id);

    if (isAlreadyBookmarked) {
      updatedBookmarks = bookmarkedMoments.filter(b => b.id !== currentQ.id);
    } else {
      updatedBookmarks = [...bookmarkedMoments, currentQ];
    }

    setBookmarkedMoments(updatedBookmarks);
    multiplayerSync.syncState({ bookmarkedMoments: updatedBookmarks });
  };

  // Reactions
  const handleSendReaction = (emoji, meta = {}) => {
    const myName = isHost ? hostName : guestName;
    spawnReaction(emoji, isHost ? 'host' : 'guest', { senderName: myName, isPeer: false, ...meta });
    multiplayerSync.sendReaction(emoji, { senderName: myName, ...meta });
  };

  // Blind Vote Handler ("Who's More Likely To?")
  const handleCastVote = (cardId, pickRole) => {
    const voter = isHost ? 'host' : 'guest';
    setCardVotes(prev => {
      const prevCard = prev[cardId] || {};
      const nextCard = { ...prevCard, [voter]: pickRole };
      if (nextCard.host && nextCard.guest) {
        if (nextCard.host === nextCard.guest) {
          playReactionSound('🥂');
        } else {
          playChimeSound();
        }
        triggerHaptic('success');
      } else {
        playClickSound();
        triggerHaptic('medium');
      }
      return { ...prev, [cardId]: nextCard };
    });

    multiplayerSync.syncState({
      cardVote: { cardId, voter, pick: pickRole }
    });
  };

  const handleShuffleVoteCard = () => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    playCardShuffleSound();
    triggerHaptic('medium');
    const usedVoteIds = questions.filter(q => q.baseVoteId).map(q => q.baseVoteId);
    const replacement = getAnotherVoteCard(relationshipType, moodPack, usedVoteIds);
    const updatedQuestions = questions.map((q, idx) => idx === currentIndex ? replacement : q);
    setQuestions(updatedQuestions);
    multiplayerSync.syncState({ questions: updatedQuestions });
  };

  // Return to Lobby
  const handleExitToLobby = () => {
    playClickSound();
    multiplayerSync.endVoiceCall();
    multiplayerSync.leaveRoom();
    setCallState('IDLE');
    setCallDuration(0);
    setIsMuted(false);
    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = null;
    }
    setScreen('LOBBY');
    setConnectionStatus('IDLE');
    setRoomCode('');
    setQuestions([]);
    setCurrentIndex(0);
    setCurrentTurn('host');
    setBookmarkedMoments([]);
    setCardVotes({});
    setErrorMessage('');
    window.history.replaceState({}, document.title, window.location.pathname);
  };

  // Send Appreciation Note
  const handleSendAppreciationNote = (note) => {
    setMyAppreciationNote(note);
    multiplayerSync.syncState({
      appreciationNote: note,
      appreciationSender: isHost ? 'host' : 'guest'
    });
  };

  const currentQuestion = questions[currentIndex] || {
    id: 'placeholder',
    text: 'Preparing your tabletop questions...',
    category: 'DEEP',
    depth: 1
  };

  const isCurrentBookmarked = bookmarkedMoments.some(b => b.id === currentQuestion.id);
  const activeSpeakerName = currentTurn === 'host' ? (hostName || 'Partner 1') : (guestName || 'Partner 2');
  const turnString = ((isHost && currentTurn === 'host') || (!isHost && currentTurn === 'guest'))
    ? `Your Turn (${activeSpeakerName})`
    : `${activeSpeakerName}'s Turn`;

  return (
    <div className="wellness-canvas">
      {/* Warm Tabletop Backdrop */}
      <div className="app-backdrop" />

      {/* Toast Message */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          top: '70px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 99990,
          padding: '8px 18px',
          borderRadius: 'var(--radius-pill)',
          background: '#1C1917',
          color: '#FFFFFF',
          fontSize: '12.5px',
          fontWeight: '700',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
          animation: 'fadeIn 0.2s ease-out',
          userSelect: 'none'
        }}>
          {toastMessage}
        </div>
      )}

      {/* Optional Voice Call: Hidden Remote Audio Stream Player */}
      <audio ref={remoteAudioRef} autoPlay playsInline style={{ display: 'none' }} />

      {/* Optional Voice Call: Incoming Non-Blocking Floating Banner */}
      {callState === 'INCOMING' && (
        <div style={{
          position: 'fixed',
          top: 'max(14px, env(safe-area-inset-top))',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100000,
          background: '#FFFFFF',
          border: '1.5px solid #1C1917',
          borderRadius: 'var(--radius-pill)',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 8px 24px rgba(28, 25, 23, 0.18)',
          animation: 'slideDownBanner 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PhoneCall size={16} strokeWidth={2.4} color="#387B6A" style={{ animation: 'pulseCall 1.2s infinite' }} />
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#1C1917' }}>
              {incomingCallerName || 'Partner'} is calling...
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={handleAcceptCall}
              style={{
                background: '#387B6A',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '9999px',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                boxShadow: '0 2px 6px rgba(56, 123, 106, 0.3)'
              }}
            >
              <Phone size={12} strokeWidth={2.6} />
              <span>Accept</span>
            </button>
            <button
              onClick={handleDeclineCall}
              style={{
                background: '#F5EFEB',
                color: '#4A443E',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '9999px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Decline
            </button>
          </div>
        </div>
      )}

      {/* Floating live reactions with organic drift and physics */}
      <div className="floating-reaction-container">
        {floatingReactions.map(r => (
          <div
            key={r.id}
            className={`floating-reaction ${r.sway || 'sway-center'}`}
            style={{
              left: `${r.xPos}%`,
              bottom: '12%',
              fontSize: `${r.sizePx || 36}px`,
              animationDelay: `${r.delayMs || 0}ms`
            }}
          >
            <span>{r.emoji}</span>
            {r.isPeer && r.senderName && (
              <span className="reaction-partner-tag">
                {r.senderName}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Partner Reaction Pill Banner */}
      {partnerReactionPill && (
        <div className="partner-reaction-pill">
          <span style={{ fontSize: '22px' }}>{partnerReactionPill.emoji}</span>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-heading)' }}>
            <strong>{partnerReactionPill.senderName}</strong> reacted {partnerReactionPill.label ? `“${partnerReactionPill.label}”` : ''}
          </span>
        </div>
      )}

      <div className="app-container">
        {/* Top Header */}
        <Header
          roomCode={roomCode}
          connectionStatus={connectionStatus}
          isHost={isHost}
          phaseName={currentQuestion?.phase || 'WARMUP'}
          onExit={handleExitToLobby}
          isSessionActive={screen !== 'LOBBY'}
          theme={theme}
          onToggleTheme={toggleTheme}
          onShowToast={(msg) => {
            setToastMessage(msg);
            setTimeout(() => setToastMessage(null), 3000);
          }}
          callState={callState}
          isMuted={isMuted}
          callDuration={callDuration}
          onStartCall={handleStartCall}
          onEndCall={handleEndCall}
          onToggleMute={handleToggleMute}
        />

        {/* SCREEN 1: LOBBY */}
        {screen === 'LOBBY' && (
          <LobbyScreen
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            initialRoomCode={new URLSearchParams(window.location.search).get('room') || ''}
            connectionStatus={connectionStatus}
            isHost={isHost}
            errorMessage={errorMessage}
            onCancelRoom={handleExitToLobby}
            isWaitingForGuest={isHost && (connectionStatus === 'WAITING_FOR_GUEST' || connectionStatus === 'CONNECTED')}
            roomCode={roomCode}
            isConnected={connectionStatus === 'CONNECTED'}
            onStartSession={handleStartSession}
            peerName={isHost ? guestName : hostName}
            myName={isHost ? hostName : guestName}
            onOpenLegal={() => setShowLegalModal(true)}
          />
        )}

        {/* SCREEN 2: ACTIVE SESSION */}
        {screen === 'SESSION' && (
          <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            {/* Tabletop Session Breadcrumb Header */}
            <div style={{
              width: '100%',
              maxWidth: '440px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '0 4px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    fontWeight: '800',
                    color: 'var(--color-ink)'
                  }}>
                    № {String(currentIndex + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--color-muted)', fontWeight: '700' }}>
                    OF {questions.length}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)'
                  }}>
                    DEPTH {['I', 'II', 'III', 'IV', 'V'][Math.max(0, (currentQuestion.depth || 1) - 1)]}
                  </span>
                  <span style={{ fontSize: '10.5px', color: 'var(--color-muted)', fontWeight: '600' }}>
                    · {currentQuestion.phase || 'CONNECTION'}
                    {moodPack && moodPack !== 'CLASSIC' && MOOD_PACKS[moodPack] ? ` · ${MOOD_PACKS[moodPack].badge} ${MOOD_PACKS[moodPack].label}` : ''}
                  </span>
                </div>
              </div>

              {/* Glowing Warm Gold/Ember Progress Track */}
              <div style={{
                width: '100%',
                height: '3px',
                background: 'rgba(0,0,0,0.06)',
                borderRadius: 'var(--radius-pill)',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${((currentIndex + 1) / (questions.length || 1)) * 100}%`,
                  background: 'linear-gradient(90deg, var(--color-gold) 0%, var(--color-ember) 100%)',
                  borderRadius: 'var(--radius-pill)',
                  transition: 'width 0.35s ease-out'
                }} />
              </div>
            </div>

            {/* Authentic Tabletop Card Carousel */}
            <CardDeckCarousel
              questions={questions}
              currentIndex={currentIndex}
              onSelectIndex={(idx) => {
                playCardSlideSound();
                triggerHaptic('light');
                setCurrentIndex(idx);
                multiplayerSync.syncState({ currentIndex: idx });
              }}
              onAdvanceCard={handleAdvance}
              onPreviousCard={handlePrevious}
              // QuestionCard props
              turnIndicator={turnString}
              relationshipType={relationshipType}
              onPassTurn={handlePassTurn}
              isBookmarked={isCurrentBookmarked}
              onToggleBookmark={handleToggleBookmark}
              myName={isHost ? hostName : guestName}
              peerName={isHost ? guestName : hostName}
              hostName={hostName}
              guestName={guestName}
              isHost={isHost}
              isConnected={connectionStatus === 'CONNECTED'}
              voteState={cardVotes[currentQuestion?.id] || {}}
              onCastVote={handleCastVote}
              onShuffleVote={handleShuffleVoteCard}
              wildcardPrompt={activeWildcardPrompt}
              onSelectWildcardPrompt={(prompt) => {
                setActiveWildcardPrompt(prompt);
                multiplayerSync.syncState({ wildcardPrompt: prompt });
              }}
              onSkipQuestion={() => handleAdvance()}
            />

            {/* Tabletop Primary Navigation Controls */}
            <div style={{
              width: '100%',
              maxWidth: '440px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '0 4px',
              marginTop: '4px',
              boxSizing: 'border-box'
            }}>
              {/* Previous Card Button */}
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="btn-secondary"
                style={{
                  minHeight: '44px',
                  padding: '8px clamp(12px, 3.5vw, 18px)',
                  opacity: currentIndex === 0 ? 0.35 : 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: 'clamp(12px, 3vw, 13.5px)',
                  fontWeight: '700',
                  borderRadius: 'var(--radius-pill)',
                  background: '#FFFFFF',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  boxShadow: 'var(--shadow-sm)',
                  flexShrink: 0
                }}
                title="Go to previous card"
              >
                <ChevronLeft size={16} strokeWidth={2.5} />
                <span>Previous</span>
              </button>

              {/* Deal Next Card Button */}
              <button
                onClick={handleAdvance}
                className="btn-primary"
                style={{
                  minHeight: '44px',
                  padding: '8px clamp(16px, 5vw, 26px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: 'clamp(12.5px, 3.2vw, 14px)',
                  fontWeight: '800',
                  borderRadius: 'var(--radius-pill)',
                  boxShadow: '0 4px 14px rgba(217, 78, 52, 0.25)',
                  flexShrink: 0
                }}
                title={currentIndex === questions.length - 1 ? 'Finish session and view saved moments' : 'Deal next card'}
              >
                <span>{currentIndex === questions.length - 1 ? 'Finish Session' : 'Next Card'}</span>
                <ChevronRight size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Live Reaction Bar */}
            <div style={{
              marginTop: '12px',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <ReactionBar onSendReaction={handleSendReaction} />
            </div>
          </div>
        )}

        {/* SCREEN 3: CLOSING */}
        {screen === 'CLOSING' && (
          <ClosingScreen
            bookmarkedMoments={bookmarkedMoments}
            relationshipType={relationshipType}
            onReturnHome={handleExitToLobby}
            hostName={hostName}
            guestName={guestName}
            peerName={isHost ? guestName : hostName}
            myName={isHost ? hostName : guestName}
            isHost={isHost}
            myAppreciationNote={myAppreciationNote}
            peerAppreciationNote={peerAppreciationNote}
            onSendAppreciationNote={handleSendAppreciationNote}
            onSendReaction={handleSendReaction}
            onStartNew={() => {
              const newDeck = buildSession(relationshipType, sessionLength, [], moodPack);
              setQuestions(newDeck);
              setCurrentIndex(0);
              setCurrentTurn('host');
              setBookmarkedMoments([]);
              setCardVotes({});
              setActiveWildcardPrompt(null);
              setMyAppreciationNote('');
              setPeerAppreciationNote('');
              setScreen('SESSION');
              multiplayerSync.syncState({
                screen: 'SESSION',
                moodPack,
                questions: newDeck,
                currentIndex: 0,
                currentTurn: 'host',
                bookmarkedMoments: [],
                cardVotes: {},
                hostName,
                guestName,
                wildcardPrompt: null,
                appreciationNote: ''
              });
            }}
          />
        )}

        {/* Legal / Privacy Policy & Terms Modal */}
        <LegalModal
          isOpen={showLegalModal}
          onClose={() => setShowLegalModal(false)}
        />
      </div>
    </div>
  );
}
