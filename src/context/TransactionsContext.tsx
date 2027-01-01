import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import ITransaction from "../interface/ITransaction";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  type QueryDocumentSnapshot,
  Timestamp,
  type DocumentData,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { AuthContext } from "./AuthContext";

interface ITransactionsContextProps {
  transactions: ITransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<ITransaction[]>>;
  saldoTotal: number;
  createTransaction: (data: FormData) => Promise<void>;
}

const TransactionsContext = createContext<
  ITransactionsContextProps | undefined
>(undefined);
TransactionsContext.displayName = "TransactionsContext";

const TransactionsProvider = ({ children }: { children: React.ReactNode }) => {
  const [transactions, setTransactions] = useState<ITransaction[]>([]);

  const { currentUser } = useContext(AuthContext);

  const getTransactions = useCallback(async (userId: string) => {
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", userId),
    );

    const querySnapshot = await getDocs(q);

    type FirestoreTransaction = Omit<ITransaction, "id" | "date"> & {
      date: Timestamp | string | Date;
    };

    function parseTransaction(
      doc: QueryDocumentSnapshot<DocumentData>,
    ): ITransaction {
      const data = doc.data() as FirestoreTransaction;

      return {
        id: doc.id,
        ...data,
        date:
          data.date instanceof Timestamp
            ? data.date.toDate()
            : data.date instanceof Date
              ? data.date
              : new Date(data.date),
      };
    }

    const myTransactions = querySnapshot.docs.map(parseTransaction);

    const sortedTransactions = myTransactions.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

    setTransactions(sortedTransactions);
  }, []);

  useEffect(() => {
    if (currentUser) {
      const userId = currentUser.uid;
      queueMicrotask(() => {
        void getTransactions(userId);
      });
      return;
    }

    queueMicrotask(() => setTransactions([]));
  }, [currentUser, getTransactions]);

  const saldoTotal = transactions.reduce((acc, item) => {
    return acc + item.value;
  }, 0);

  const createTransaction = async (data: FormData) => {
    if (!currentUser) return;

    const dateValue = String(data.get("date") ?? "");
    const date = new Date(`${dateValue}T12:00:00`);
    if (Number.isNaN(date.getTime())) {
      throw new Error("Data inválida");
    }

    const value = Number(data.get("value"));
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error("Valor inválido");
    }

    const newTransaction: Omit<ITransaction, "id"> = {
      description: String(data.get("description") ?? "").trim(),
      value,
      category: String(data.get("category") ?? "").trim(),
      date,
      paymentMethod: String(data.get("paymentMethod") ?? "").trim(),
      recurrent: data.get("recurrent") === "on",
      pay: data.get("pay") === "on",
      type: data.get("type") as "Despesa" | "Receita",
      userId: currentUser.uid,
    };

    if (
      !newTransaction.description ||
      !newTransaction.category ||
      !newTransaction.paymentMethod
    ) {
      throw new Error("Preencha todos os campos");
    }

    try {
      const adjustedValue =
        newTransaction.type === "Despesa"
          ? -Math.abs(newTransaction.value)
          : Math.abs(newTransaction.value);

      await addDoc(collection(db, "transactions"), {
        ...newTransaction,
        value: adjustedValue,
        date: newTransaction.date,
      });

      await getTransactions(currentUser.uid);
    } catch (error) {
      console.error("Erro ao criar transação: ", error);
      throw error;
    }
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        setTransactions,
        saldoTotal,
        createTransaction,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
};

export { TransactionsContext, TransactionsProvider };
