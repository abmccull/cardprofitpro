import { TransactionForm } from '@/components/transaction-form';

export default function TransactionsPage() {
  return (
    <div className="container mx-auto py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-muted-foreground">
          Record purchases and sales that happen outside marketplace integrations.
        </p>
      </div>
      <TransactionForm />
    </div>
  );
}
