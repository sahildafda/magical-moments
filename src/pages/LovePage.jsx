import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartCrack, ArrowLeft } from 'lucide-react';
import Loading from '../components/Loading';
import LoveLock from '../components/LoveLock';
import RomanticTemplate from '../components/templates/RomanticTemplate';
import WeddingTemplate from '../components/templates/WeddingTemplate';
import BirthdayTemplate from '../components/templates/BirthdayTemplate';
import PartyTemplate from '../components/templates/PartyTemplate';

const LovePage = () => {
  const { coupleId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let active = true;
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/data/${coupleId}.json`);
        if (!response.ok) {
          throw new Error('Celebration data not found');
        }
        const jsonData = await response.json();
        if (active) {
          setData(jsonData);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (coupleId) {
      loadData();
      setUnlocked(sessionStorage.getItem(`love-unlock-${coupleId}`) === 'true');
    } else {
      setError('No page ID provided');
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [coupleId]);

  const handleUnlock = () => {
    sessionStorage.setItem(`love-unlock-${coupleId}`, 'true');
    setUnlocked(true);
  };

  if (loading) {
    return <Loading />;
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fff5f7] via-[#fdf2f4] to-[#fbe7ec] px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-center bg-white/90 backdrop-blur-xl border border-rose-200/70 rounded-[2rem] p-10 sm:p-12 max-w-md romantic-shadow"
        >
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500">
            <HeartCrack className="w-8 h-8" />
          </div>
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
            Celebration Not Found
          </h2>
          <p className="font-body text-sm text-slate-600 mb-7 leading-relaxed">
            We couldn&apos;t find a page for <span className="font-semibold text-rose-700">&ldquo;{coupleId}&rdquo;</span>.
            Check the link or explore our demos.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 text-white text-sm font-semibold shadow-lg hover:brightness-105 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Explore Magical Moments
          </Link>
        </motion.div>
      </div>
    );
  }

  if (data.loveCode && !unlocked) {
    const coupleLabel = [data.boyName || data.groomName, data.girlName || data.brideName]
      .filter(Boolean)
      .join(' & ');
    return (
      <LoveLock
        correctCode={data.loveCode}
        onUnlock={handleUnlock}
        coupleNames={coupleLabel}
      />
    );
  }

  const templateType = (data.type || 'romantic').toLowerCase();

  const renderTemplate = () => {
    switch (templateType) {
      case 'wedding':
        return <WeddingTemplate data={data} pageId={coupleId} />;
      case 'birthday':
        return <BirthdayTemplate data={data} pageId={coupleId} />;
      case 'party':
        return <PartyTemplate data={data} pageId={coupleId} />;
      case 'romantic':
      default:
        return <RomanticTemplate data={data} pageId={coupleId} />;
    }
  };

  return (
    <motion.div
      key={`${coupleId}-${templateType}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {renderTemplate()}
    </motion.div>
  );
};

export default LovePage;
