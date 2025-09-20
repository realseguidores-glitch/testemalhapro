import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { supabase } from '../lib/supabaseClient';
import { Team } from '../types';
import { Loader2 } from 'lucide-react';

interface HomeContext {
  selectedLeague: number | 'all';
  handleAddToCart: (team: Team) => void;
}

const Home: React.FC = () => {
  const { selectedLeague, handleAddToCart } = useOutletContext<HomeContext>();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [isImageToggled, setIsImageToggled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setIsImageToggled(prev => !prev), 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchTeams = async () => {
      setLoading(true);
      let query = supabase.from('teams').select('*, leagues(name)');

      if (selectedLeague !== 'all') {
        query = query.eq('league_id', selectedLeague);
      }
      
      const { data, error } = await query.order('name');

      if (error) {
        console.error('Error fetching teams:', error);
      } else {
        setTeams(data || []);
      }
      setLoading(false);
    };

    fetchTeams();
  }, [selectedLeague]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Conheça nossa coleção
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          As melhores camisetas de time com qualidade tailandesa. Encontre a camisa do seu time favorito!
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-red-600" size={48} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {teams.map((team) => (
              <ProductCard
                key={team.id}
                team={team}
                onAddToCart={handleAddToCart}
                isImageToggled={isImageToggled}
              />
            ))}
          </div>

          {teams.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-500">Nenhum time encontrado nesta categoria.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
