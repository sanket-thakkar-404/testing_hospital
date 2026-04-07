import { useState, useMemo } from "react";
import { Search, Mail, Phone, Clock, ArrowLeft } from "lucide-react";
import { dummyEnquiries, Enquiry } from "../../../data/dummyAdminData";

const EnquiriesView = () => {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(dummyEnquiries[0]?.id || null);

  const filteredEnquiries = useMemo(() => {
    return dummyEnquiries.filter((enq) =>
      enq.name.toLowerCase().includes(search.toLowerCase()) ||
      enq.product?.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const selectedEnquiry = useMemo(() => {
    return dummyEnquiries.find((e) => e.id === selectedId);
  }, [selectedId]);

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.14)-theme(spacing.8))] -m-8">
      {/* Header Area */}
      <div className="px-8 py-6 border-b border-border bg-background shrink-0">
        <h2 className="text-3xl font-serif text-foreground mb-1">Enquiries</h2>
        <p className="text-muted-foreground text-sm">
          {dummyEnquiries.filter(e => e.status === 'NEW').length} new enquiries
        </p>
      </div>

      {/* Split View Content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Pane: List */}
        <div className={`w-full md:w-[400px] lg:w-[450px] border-r border-border bg-surface-alt flex flex-col shrink-0 ${selectedId ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-border bg-background">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search enquiries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredEnquiries.map((enq) => (
              <div
                key={enq.id}
                onClick={() => setSelectedId(enq.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  selectedId === enq.id
                    ? 'bg-card border-primary/30 shadow-sm ring-1 ring-primary/20'
                    : 'bg-card border-border hover:border-primary/30 hover:shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground">{enq.name}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    enq.status === 'NEW' ? 'bg-primary/10 text-primary' :
                    enq.status === 'READ' ? 'bg-muted text-muted-foreground' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {enq.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                  {enq.message}
                </p>
                <div className="text-[11px] text-muted-foreground/70">
                  {new Date(enq.date).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Pane: Detail View */}
        <div className={`flex-1 flex flex-col bg-background ${!selectedId ? 'hidden md:flex' : 'flex'}`}>
          {selectedEnquiry ? (
            <>
              {/* Detail Header (Mobile Only Back Button) */}
              <div className="md:hidden p-4 border-b border-border bg-card flex items-center">
                <button 
                  onClick={() => setSelectedId(null)}
                  className="flex items-center text-sm text-primary font-medium"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to list
                </button>
              </div>

              {/* Detail Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="max-w-2xl mx-auto bg-card border border-border rounded-xl shadow-sm p-8">
                  <div className="border-b border-border pb-6 mb-6">
                    <h3 className="text-2xl font-serif text-foreground mb-1">{selectedEnquiry.name}</h3>
                    <p className="text-sm text-primary flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {selectedEnquiry.email}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Phone className="h-3 w-3" /> Phone
                      </p>
                      <p className="text-sm text-foreground">{selectedEnquiry.phone}</p>
                    </div>

                    {selectedEnquiry.product && (
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Product / Department</p>
                        <p className="text-sm text-foreground">{selectedEnquiry.product}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Message</p>
                      <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                        {selectedEnquiry.message}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Received on {new Date(selectedEnquiry.date).toLocaleString()}
                      </p>
                      
                      {selectedEnquiry.status !== 'REPLIED' && (
                        <button className="bg-primary hover:bg-primary text-white px-6 py-2.5 rounded-md text-sm font-medium tracking-wide transition-colors flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          MARK AS REPLIED
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <p>Select an enquiry to read</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default EnquiriesView;
