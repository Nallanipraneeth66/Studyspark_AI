import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react';
import GlassCard from './GlassCard.jsx';
import GlassButton from './GlassButton.jsx';
import { useNavigate } from 'react-router';

export default function ErrorDisplay({ message, onRetry }) {
  const navigate = useNavigate();

  return (
    <GlassCard variant="strong" className="p-8 sm:p-10 text-center max-w-md mx-auto my-6 border-red-500/30 bg-red-500/[0.05] space-y-6">
      <div className="w-16 h-16 mx-auto rounded-3xl bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center shadow-lg shadow-red-500/20">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">Oops! Something went wrong</h3>
        <p className="text-sm text-white/70 leading-relaxed max-w-sm mx-auto">
          {message || 'Unable to complete your request. Please check your topic or try again.'}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        {onRetry && (
          <GlassButton variant="primary" size="md" onClick={onRetry} icon={RefreshCw}>
            Try Again
          </GlassButton>
        )}
        <GlassButton variant="secondary" size="md" onClick={() => navigate('/')} icon={ArrowLeft}>
          Go Back Home
        </GlassButton>
      </div>
    </GlassCard>
  );
}
