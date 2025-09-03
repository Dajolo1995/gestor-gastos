import React, { useEffect } from "react";
import { useAllAccounts } from "../../hoocks/accounts";

const Accounts: React.FC = () => {
  const [getAccount, { data, loading, error }] = useAllAccounts(); // 👈 aquí SÍ lo llamas

  const search = async () => {
    try {
      await getAccount();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    search();
  }, []);

  if (loading) return <p>Cargando…</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Accounts</h2>
      <ul>
        {data?.allPosts?.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default Accounts;
