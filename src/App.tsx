import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Link, useParams, NavLink } from 'react-router-dom';
import { ArrowLeft, Building2, DollarSign, Calendar, TrendingUp, Shield, ArrowRight, Users, Search, ChevronLeft, ChevronRight, CheckCircle, Home, FileText, BarChart } from 'lucide-react';

// STYLING FOR index.css SHOULD BE:
// @tailwind base;
// @tailwind components;
// @tailwind utilities;
//
// @layer base {
//   body {
//     @apply text-slate-600 antialiased bg-slate-50;
//   }
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// DATA INTERFACES & MOCK DATA
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

export interface LoanFormData {
  productType: string;
  state: string;
  propertyType: string;
  escrow: string;
  occupancyType: string;
  zipCode: string;
}

interface ResultsFormData {
  modelledInterestRate: string;
  amountSavedPerMonth: string;
  paybackPeriod: string;
  escrow: string;
  occupancyType: string;
}

interface LoanRecord {
  loanId: string;
  productType: string;
  originationDate: string;
  loanTerm: number;
  investor: string;
  customerId: string;
  interestRate: number;
  originalPropertyValue: number;
  currentEstimatedPropertyValue: number;
  originalLoanBalance: number;
  originalLoanToValue: number;
  paymentPI: number;
  mortgageInsurance: number;
  currentLoanToValue: number;
  currentLoanBalance: number;
  calculatedLoanToValue: number;
}

interface LoanDetail {
    loanId: string;
    productType: string;
    originationDate: string;
    loanTerm: number;
    investor: string;
    customerId: string;
    interestRate: number;
    originalPropertyValue: number;
    currentEstimatedPropertyValue: number;
    originalLoanBalance: number;
    originalLoanToValue: number;
    paymentPI: number;
    mortgageInsurance: number;
    currentLoanToValue: number;
    currentLoanBalance: number;
    calculatedLoanToValue: number;
}

interface LoanOption {
    loanType: string;
    closingCost: number;
    savingsPerMonth: number;
    paybackPeriod: number;
    insurance: number;
}

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

const generateMockData = (): LoanRecord[] => {
  const investors = ['Fannie Mae', 'Freddie Mac', 'Wells Fargo', 'Chase', 'Bank of America', 'Quicken Loans'];
  const productTypes = ['C30', 'C20', 'FHA', 'VA', 'Jumbo'];
  
  return Array.from({ length: 100 }, (_, index) => {
    const loanId = `LN${(index + 1).toString().padStart(6, '0')}`;
    const customerId = `CU${(index + 1).toString().padStart(5, '0')}`;
    const originalPropertyValue = Math.floor(Math.random() * 500000) + 200000;
    const originalLoanBalance = Math.floor(originalPropertyValue * (0.7 + Math.random() * 0.2));
    const currentLoanBalance = Math.floor(originalLoanBalance * (0.6 + Math.random() * 0.3));
    const currentEstimatedPropertyValue = Math.floor(originalPropertyValue * (0.9 + Math.random() * 0.3));
    
    return {
      loanId,
      productType: productTypes[Math.floor(Math.random() * productTypes.length)],
      originationDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toLocaleDateString(),
      loanTerm: Math.random() > 0.7 ? 15 : 30,
      investor: investors[Math.floor(Math.random() * investors.length)],
      customerId,
      interestRate: parseFloat((2.5 + Math.random() * 4).toFixed(3)),
      originalPropertyValue,
      currentEstimatedPropertyValue,
      originalLoanBalance,
      originalLoanToValue: parseFloat(((originalLoanBalance / originalPropertyValue) * 100).toFixed(2)),
      paymentPI: Math.floor(originalLoanBalance * 0.005 + Math.random() * 1000),
      mortgageInsurance: Math.floor(Math.random() * 300) + 50,
      currentLoanToValue: parseFloat(((currentLoanBalance / currentEstimatedPropertyValue) * 100).toFixed(2)),
      currentLoanBalance,
      calculatedLoanToValue: parseFloat(((currentLoanBalance / currentEstimatedPropertyValue) * 100).toFixed(2))
    };
  });
};

const getLoanById = (loanId: string): LoanDetail | null => {
  const mockLoan: LoanDetail = {
    loanId, productType: 'C30', originationDate: '03/15/2022', loanTerm: 30, investor: 'Fannie Mae', customerId: `CU${loanId.slice(-5)}`, interestRate: 3.75, originalPropertyValue: 485000, currentEstimatedPropertyValue: 520000, originalLoanBalance: 388000, originalLoanToValue: 80.0, paymentPI: 1795, mortgageInsurance: 285, currentLoanToValue: 74.6, currentLoanBalance: 365000, calculatedLoanToValue: 70.2
  };
  return mockLoan;
};

const getLoanOptions = (): LoanOption[] => {
  return [
    { loanType: 'Conventional 30-Year Fixed', closingCost: 3500, savingsPerMonth: 245, paybackPeriod: 14, insurance: 285 },
    { loanType: 'Conventional 15-Year Fixed', closingCost: 3200, savingsPerMonth: 180, paybackPeriod: 18, insurance: 0 },
    { loanType: 'FHA 30-Year Fixed', closingCost: 2800, savingsPerMonth: 320, paybackPeriod: 9, insurance: 425 },
    { loanType: 'VA 30-Year Fixed', closingCost: 2500, savingsPerMonth: 380, paybackPeriod: 7, insurance: 0 },
    { loanType: 'Jumbo 30-Year Fixed', closingCost: 4200, savingsPerMonth: 195, paybackPeriod: 22, insurance: 0 }
  ];
};

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// SHARED COMPONENTS
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const Header = () => (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-20 border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-indigo-600" />
            <span className="text-2xl font-bold text-slate-900">LoanPro</span>
          </Link>
          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}>Application</NavLink>
            <NavLink to="/loan-table" className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}>Portfolio</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );

const PageTitle = ({ title, subtitle, backButton }: { title: string, subtitle?: string, backButton?: { text: string, to: string } }) => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">{title}</h1>
        {subtitle && <p className="text-lg text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {backButton && (
        <button onClick={() => navigate(backButton.to, {state: {formData: location.state?.formData}})} className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-slate-700 font-semibold rounded-lg border border-slate-300 hover:bg-slate-100 transition-colors duration-200 shadow-sm self-start sm:self-center">
          <ArrowLeft className="w-5 h-5" /> {backButton.text}
        </button>
      )}
    </div>
  );
};

const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col ${className}`}>
      {children}
    </div>
  );

const CardHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="p-6 bg-white border-b border-slate-200">
    <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
    {subtitle && <p className="text-slate-500 mt-1 text-sm">{subtitle}</p>}
  </div>
);

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// PAGE COMPONENTS
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

function LoanForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoanFormData>({
    productType: '', state: '', propertyType: '', escrow: '', occupancyType: '', zipCode: ''
  });

  const handleChange = (field: keyof LoanFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(formData).some(value => !value.trim())) {
      alert('Please fill in all required fields');
      return;
    }
    navigate('/results', { state: { formData } });
  };

  return (
    <div className="max-w-4xl mx-auto">
       <PageTitle title="New Loan Application" subtitle="Complete the form to find eligible loan options." />
      <Card>
        <CardHeader title="Loan Details" subtitle="Please fill in all required information." />
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 'productType', label: 'Product Type', options: ['C30', 'C20', 'P20', 'Balloon', 'C 5/6 ARM'] },
              { id: 'state', label: 'State', options: US_STATES },
              { id: 'propertyType', label: 'Property Type', options: ['Condo', 'Single Family'] },
              { id: 'escrow', label: 'Escrow', options: ['Yes', 'No'] },
              { id: 'occupancyType', label: 'Occupancy Type', options: ['Primary', 'Secondary', 'Investment'] }
            ].map(({ id, label, options }) => (
              <div className="space-y-2" key={id}>
                <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label} *</label>
                <select id={id} value={formData[id as keyof LoanFormData]} onChange={(e) => handleChange(id as keyof LoanFormData, e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-800 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 shadow-sm appearance-none">
                  <option value="">Select {label}</option>
                  {options.map(opt => <option key={opt} value={opt.toLowerCase()}>{opt}</option>)}
                </select>
              </div>
            ))}
            <div className="space-y-2">
              <label htmlFor="zipCode" className="block text-sm font-medium text-slate-700">Zip Code *</label>
              <input id="zipCode" type="text" value={formData.zipCode} onChange={(e) => handleChange('zipCode', e.target.value)} placeholder="Enter Zip Code" maxLength={10} className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-800 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 shadow-sm" />
            </div>
          </div>
          <div className="pt-8 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300/50 transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40">
              Find My Options <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData as LoanFormData;
  const [resultsForm, setResultsForm] = useState<ResultsFormData>({
    modelledInterestRate: '', amountSavedPerMonth: '', paybackPeriod: '', escrow: '', occupancyType: '',
  });

  if (!formData) { navigate('/'); return null; }
  
  const handleChange = (field: keyof ResultsFormData, value: string) => {
    setResultsForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(resultsForm).some(v => !v.trim())) { alert('Please fill in all required fields'); return; }
    navigate('/loan-table', { state: { formData, resultsData: resultsForm } });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <PageTitle title="Loan Scenario Results" subtitle={`Based on your application for a ${formData.propertyType} in ${formData.state}.`} backButton={{text: 'Back to Application', to: '/'}} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader title="Application Summary" />
            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Product Type:</span><p className="font-medium text-slate-800 capitalize">{formData.productType}</p></div>
              <div className="flex justify-between"><span className="text-slate-500">Property Type:</span><p className="font-medium text-slate-800 capitalize">{formData.propertyType}</p></div>
              <div className="flex justify-between"><span className="text-slate-500">Location:</span><p className="font-medium text-slate-800 capitalize">{formData.state}, {formData.zipCode}</p></div>
              <div className="flex justify-between"><span className="text-slate-500">Escrow:</span><p className="font-medium text-slate-800 capitalize">{formData.escrow}</p></div>
              <div className="flex justify-between"><span className="text-slate-500">Occupancy:</span><p className="font-medium text-slate-800 capitalize">{formData.occupancyType}</p></div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2"><h3 className="text-base font-medium text-slate-500">Eligible Mortgage Loans</h3><div className="p-2 rounded-lg bg-indigo-100"><Users className="w-5 h-5 text-indigo-600" /></div></div><p className="text-3xl font-bold text-slate-900">5,281</p>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader title="Loan Optimization" subtitle="Fine-tune your parameters to see eligible loans."/>
              <form onSubmit={handleSubmit} className="p-8 flex flex-col flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Revised Interest Rate (bps) *</label><input type="number" value={resultsForm.modelledInterestRate} onChange={(e) => handleChange('modelledInterestRate', e.target.value)} placeholder="e.g., 375" className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500" /><p className="text-xs text-slate-500 mt-1">100 bps = 1%.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Min. Monthly Savings *</label><input type="number" value={resultsForm.amountSavedPerMonth} onChange={(e) => handleChange('amountSavedPerMonth', e.target.value)} placeholder="e.g., 250" className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500" /><p className="text-xs text-slate-500 mt-1">In dollars.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Payback Period (Months) *</label><input type="number" value={resultsForm.paybackPeriod} onChange={(e) => handleChange('paybackPeriod', e.target.value)} placeholder="e.g., 36" className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500" /><p className="text-xs text-slate-500 mt-1">Months to break even.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Refinance - Escrow *</label><select value={resultsForm.escrow} onChange={(e) => handleChange('escrow', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 appearance-none"><option value="">Select</option><option value="yes">Yes</option><option value="no">No</option></select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700">Refinance - Occupancy Type *</label><select value={resultsForm.occupancyType} onChange={(e) => handleChange('occupancyType', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 appearance-none"><option value="">Select</option><option value="primary">Primary</option><option value="secondary">Secondary</option></select>
                  </div>
                </div>
                <div className="pt-8 flex justify-end mt-auto"><button type="submit" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300/50 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40">View Loan Options <ArrowRight className="w-5 h-5" /></button></div>
              </form>
            </Card>
        </div>
      </div>
    </div>
  );
}

function LoanTablePage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchCustomerId, setSearchCustomerId] = useState('');
    const [searchLoanId, setSearchLoanId] = useState('');
    const recordsPerPage = 10;
    const mockData = useMemo(() => generateMockData(), []);

    const filteredData = useMemo(() => mockData.filter(record => 
        (searchCustomerId === '' || record.customerId.toLowerCase().includes(searchCustomerId.toLowerCase())) &&
        (searchLoanId === '' || record.loanId.toLowerCase().includes(searchLoanId.toLowerCase()))
    ), [mockData, searchCustomerId, searchLoanId]);

    const totalPages = Math.ceil(filteredData.length / recordsPerPage);
    const currentRecords = filteredData.slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage);

    React.useEffect(() => { setCurrentPage(1); }, [searchCustomerId, searchLoanId]);

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
    
    return (
        <div className="max-w-full mx-auto space-y-8">
            <PageTitle title="Loan Portfolio" subtitle="Comprehensive loan data with advanced filtering." backButton={{text: 'Back to Results', to: '/results'}}/>
            <Card>
              <CardHeader title="Filter Loans" />
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative"><Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" /><input type="text" placeholder="Search by Customer ID" value={searchCustomerId} onChange={(e) => setSearchCustomerId(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 text-slate-800 rounded-lg focus:ring-2 focus:ring-indigo-500" /></div>
                  <div className="relative"><Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" /><input type="text" placeholder="Search by Loan ID" value={searchLoanId} onChange={(e) => setSearchLoanId(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 text-slate-800 rounded-lg focus:ring-2 focus:ring-indigo-500" /></div>
              </div>
            </Card>
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-100/80">
                            <tr>
                                <th scope="col" className="px-6 py-4 font-semibold">Loan ID</th><th scope="col" className="px-6 py-4 font-semibold">Customer ID</th><th scope="col" className="px-6 py-4 font-semibold">Product</th><th scope="col" className="px-6 py-4 font-semibold">Interest Rate</th><th scope="col" className="px-6 py-4 font-semibold">Current Balance</th><th scope="col" className="px-6 py-4 font-semibold">Current LTV</th><th scope="col" className="px-6 py-4 font-semibold">Investor</th><th scope="col" className="px-6 py-4 font-semibold">Origination Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {currentRecords.map((record) => (
                                <tr key={record.loanId} className="hover:bg-slate-50 transition-colors duration-150">
                                    <td className="px-6 py-4 font-medium whitespace-nowrap"><Link to={`/loan-details/${record.loanId}`} className="text-indigo-600 hover:text-indigo-700 hover:underline">{record.loanId}</Link></td>
                                    <td className="px-6 py-4 whitespace-nowrap">{record.customerId}</td><td className="px-6 py-4 whitespace-nowrap">{record.productType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-slate-800">{record.interestRate}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-slate-800">{formatCurrency(record.currentLoanBalance)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-slate-800">{record.currentLoanToValue}%</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{record.investor}</td><td className="px-6 py-4 whitespace-nowrap">{record.originationDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {totalPages > 1 && (
                    <div className="px-4 py-3 flex items-center justify-between border-t border-slate-200 sm:px-6">
                        <div><p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-800">{ (currentPage - 1) * recordsPerPage + 1 }</span> to <span className="font-medium text-slate-800">{Math.min(currentPage * recordsPerPage, filteredData.length)}</span> of <span className="font-medium text-slate-800">{filteredData.length}</span> results</p></div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            <button onClick={() => setCurrentPage(c => Math.max(1, c - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 transition-colors"><ChevronLeft className="h-5 w-5" /></button>
                            <button onClick={() => setCurrentPage(c => Math.min(totalPages, c + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50 transition-colors"><ChevronRight className="h-5 w-5" /></button>
                        </nav>
                    </div>
                )}
            </Card>
        </div>
    );
}

function LoanDetailsPage() {
    const { loanId } = useParams<{ loanId: string }>();
    const navigate = useNavigate();
    const loanDetail = loanId ? getLoanById(loanId) : null;
    const loanOptions = getLoanOptions();

    const InfoCard = ({ title, icon: Icon, children }: { title: string, icon: React.ElementType, children: React.ReactNode }) => (
      <Card>
          <div className="p-5 bg-white border-b border-slate-200 flex items-center gap-4">
              <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Icon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">{title}</h3>
          </div>
          <div className="p-6 flex-grow">
               <div className="space-y-4 text-sm">{children}</div>
          </div>
      </Card>
    );

    const InfoPair = ({ label, value }: { label: string, value: React.ReactNode }) => (
        <div className="flex justify-between items-center"><span className="text-slate-500">{label}:</span><span className="font-medium text-slate-800 text-right">{value}</span></div>
    );

    if (!loanDetail) return <div className="text-center p-12"><h1 className="text-2xl font-bold text-slate-800 mb-4">Loan Not Found</h1><button onClick={() => navigate('/loan-table')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Back to Loan Table</button></div>;

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
    
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <PageTitle title="Loan Details" subtitle={`Loan ID: ${loanDetail.loanId}`} backButton={{text: 'Back to Loan Table', to: '/loan-table'}} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <InfoCard title="Basic Information" icon={FileText}><InfoPair label="Loan ID" value={loanDetail.loanId} /><InfoPair label="Customer ID" value={loanDetail.customerId} /><InfoPair label="Product Type" value={loanDetail.productType} /><InfoPair label="Origination Date" value={loanDetail.originationDate} /><InfoPair label="Loan Term" value={`${loanDetail.loanTerm} years`} /><InfoPair label="Investor" value={loanDetail.investor} /></InfoCard>
                <InfoCard title="Property & Loan Values" icon={Home}><InfoPair label="Original Property Value" value={formatCurrency(loanDetail.originalPropertyValue)} /><InfoPair label="Current Property Value" value={formatCurrency(loanDetail.currentEstimatedPropertyValue)} /><InfoPair label="Value Change" value={<span className="text-emerald-600 font-semibold">+{formatCurrency(loanDetail.currentEstimatedPropertyValue - loanDetail.originalPropertyValue)}</span>} /><hr className="my-3 border-slate-200" /><InfoPair label="Original Loan Balance" value={formatCurrency(loanDetail.originalLoanBalance)} /><InfoPair label="Current Loan Balance" value={formatCurrency(loanDetail.currentLoanBalance)} /></InfoCard>
                <InfoCard title="Financial Details" icon={DollarSign}><InfoPair label="Interest Rate" value={`${loanDetail.interestRate}%`} /><InfoPair label="Payment (P&I)" value={formatCurrency(loanDetail.paymentPI)} /><InfoPair label="Mortgage Insurance" value={formatCurrency(loanDetail.mortgageInsurance)} /></InfoCard>
                <InfoCard title="Loan to Value (LTV)" icon={BarChart}><InfoPair label="Original LTV" value={`${loanDetail.originalLoanToValue}%`} /><InfoPair label="Current LTV" value={`${loanDetail.currentLoanToValue}%`} /><InfoPair label="Calculated LTV" value={`${loanDetail.calculatedLoanToValue}%`} /></InfoCard>
            </div>
            <Card>
                <CardHeader title="Available Refinance Options" subtitle="Compare different loan products and their potential benefits." />
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-slate-600">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-100/80">
                      <tr>
                        <th scope="col" className="px-6 py-4 font-semibold">Loan Type</th><th scope="col" className="px-6 py-4 font-semibold">Closing Cost</th><th scope="col" className="px-6 py-4 font-semibold">Monthly Savings</th><th scope="col" className="px-6 py-4 font-semibold">Payback Period</th><th scope="col" className="px-6 py-4 font-semibold">Insurance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {loanOptions.map((option, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap"><div className="flex items-center gap-3"><Shield className="w-5 h-5 text-slate-400" /><span className="font-medium text-slate-800">{option.loanType}</span></div></td>
                          <td className="px-6 py-4 whitespace-nowrap text-slate-800">{formatCurrency(option.closingCost)}</td>
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-emerald-600">{formatCurrency(option.savingsPerMonth)}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{option.paybackPeriod} months</td>
                          <td className="px-6 py-4 whitespace-nowrap">{option.insurance > 0 ? formatCurrency(option.insurance) : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
            </Card>
        </div>
    );
}


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// MAIN APP COMPONENT
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <Routes>
            <Route path="/" element={<LoanForm />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/loan-table" element={<LoanTablePage />} />
            <Route path="/loan-details/:loanId" element={<LoanDetailsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
