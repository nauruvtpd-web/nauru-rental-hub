import React, { useState } from 'react'
import { AlertTriangle, Download, Send } from 'lucide-react'

function DisputeResolution() {
  const [disputes] = useState([
    {
      id: '1',
      bookingId: 'BOOK-001',
      type: 'damage',
      title: 'Damage to rental vehicle',
      status: 'open',
      claimedAmount: 450,
      reportedBy: 'Supplier',
      description: 'Front bumper damaged during rental period',
      evidence: ['photo1.jpg', 'photo2.jpg', 'receipt.pdf'],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      daysOpen: 3,
    },
    {
      id: '2',
      bookingId: 'BOOK-002',
      type: 'cancellation',
      title: 'Disputed cancellation fee',
      status: 'in_review',
      claimedAmount: 150,
      reportedBy: 'Customer',
      description: 'Customer claims emergency cancellation should have full refund',
      evidence: [],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      daysOpen: 1,
    },
  ])

  const [selectedDispute, setSelectedDispute] = useState(disputes[0])
  const [resolution, setResolution] = useState('')
  const [resolutionType, setResolutionType] = useState('partial_refund')

  const handleResolve = () => {
    alert(`Dispute ${selectedDispute.id} resolved as ${resolutionType}`)
    // Update dispute status
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-700'
      case 'in_review':
        return 'bg-yellow-100 text-yellow-700'
      case 'resolved':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-neutral-100 text-neutral-700'
    }
  }

  const getTypeLabel = (type) => {
    const labels = {
      damage: 'Damage Claim',
      cancellation: 'Cancellation Dispute',
      payment: 'Payment Issue',
      no_show: 'No-Show',
      safety: 'Safety Concern',
    }
    return labels[type] || type
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card p-6 bg-orange-50 border border-orange-200">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-orange-600" />
          Dispute Resolution Centre
        </h2>
        <p className="text-neutral-700">
          Manage disputes between customers and suppliers. Evidence-based decisions protect both parties.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Disputes List */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h3 className="text-lg font-bold mb-4">Active Disputes ({disputes.length})</h3>
            <div className="space-y-2">
              {disputes.map((dispute) => (
                <button
                  key={dispute.id}
                  onClick={() => setSelectedDispute(dispute)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selectedDispute.id === dispute.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="font-bold text-sm mb-1">{dispute.title}</div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-neutral-600">{getTypeLabel(dispute.type)}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getStatusColor(dispute.status)}`}>
                      {dispute.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-600\">A${dispute.claimedAmount}</span>
                    <span className="text-xs text-neutral-600\">{dispute.daysOpen}d ago</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dispute Details */}
        <div className="lg:col-span-2">
          {selectedDispute && (
            <div className="space-y-4">
              {/* Details Card */}
              <div className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedDispute.title}</h3>
                    <p className="text-neutral-600\">Booking #{selectedDispute.bookingId}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-lg font-bold ${getStatusColor(selectedDispute.status)}`}>
                    {selectedDispute.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-neutral-200">
                  <div>
                    <p className="text-neutral-600 text-sm\">Dispute Type</p>
                    <p className="font-bold\">{getTypeLabel(selectedDispute.type)}</p>
                  </div>
                  <div>
                    <p className="text-neutral-600 text-sm\">Claimed Amount</p>
                    <p className="font-bold\">A${selectedDispute.claimedAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-neutral-600 text-sm\">Days Open</p>
                    <p className="font-bold\">{selectedDispute.daysOpen} days</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className=\"font-bold mb-2\">Description</p>
                  <p className=\"text-neutral-700\">{selectedDispute.description}</p>
                </div>

                {/* Evidence */}
                {selectedDispute.evidence.length > 0 && (
                  <div className=\"mb-6 pb-6 border-b border-neutral-200\">
                    <p className=\"font-bold mb-2\">Evidence Provided</p>
                    <div className=\"space-y-2\">
                      {selectedDispute.evidence.map((file, idx) => (
                        <div key={idx} className=\"flex items-center justify-between p-3 bg-neutral-50 rounded\">
                          <span className=\"text-sm\">{file}</span>
                          <button className=\"text-primary-600 hover:text-primary-700\">
                            <Download className=\"w-4 h-4\" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Statements */}
                <div className=\"space-y-3\">
                  <div className=\"bg-blue-50 p-4 rounded border border-blue-200\">
                    <p className=\"font-bold text-sm mb-1\">{selectedDispute.reportedBy} Statement</p>
                    <p className=\"text-sm\">{selectedDispute.description}</p>
                  </div>
                </div>
              </div>

              {/* Resolution */}
              {selectedDispute.status !== 'resolved' && (
                <div className=\"card p-6 bg-green-50 border border-green-200\">
                  <h4 className=\"text-lg font-bold mb-4\">Resolve Dispute</h4>

                  <div className=\"space-y-4\">
                    <div>
                      <label className=\"block text-sm font-medium mb-2\">Resolution Type</label>
                      <select
                        value={resolutionType}
                        onChange={(e) => setResolutionType(e.target.value)}
                        className=\"form-select\"
                      >
                        <option value=\"full_refund\">Full Refund</option>
                        <option value=\"partial_refund\">Partial Refund</option>
                        <option value=\"no_refund\">No Refund</option>
                        <option value=\"charge_customer\">Charge Customer for Damages</option>
                      </select>
                    </div>

                    <div>
                      <label className=\"block text-sm font-medium mb-2\">Admin Notes & Resolution</label>
                      <textarea
                        value={resolution}
                        onChange={(e) => setResolution(e.target.value)}
                        placeholder=\"Provide detailed reasoning for your resolution...\"
                        className=\"form-textarea\"
                        rows={4}
                      />
                    </div>

                    <div className=\"flex gap-3\">
                      <button
                        onClick={handleResolve}
                        disabled={!resolution}
                        className=\"btn btn-primary flex-1 justify-center\"
                      >
                        <Send className=\"w-4 h-4 mr-2\" />
                        Resolve Dispute
                      </button>
                      <button className=\"btn btn-outline flex-1 justify-center\">
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Guidance */}
      <div className=\"card p-6 bg-neutral-50 border border-neutral-200\">
        <h4 className=\"font-bold mb-3\">Resolution Guidelines</h4>
        <ul className=\"text-sm space-y-2 text-neutral-700\">
          <li>✓ Base decisions on evidence provided (photos, messages, booking terms)</li>
          <li>✓ Consider both parties' statements fairly</li>
          <li>✓ Check damage claim policy and cancellation terms</li>
          <li>✓ Ensure decisions are documented for audit trail</li>
          <li>✓ Contact parties if additional information is needed</li>
          <li>✓ Escalate to owner if settlement cannot be reached</li>
        </ul>
      </div>
    </div>
  )
}

export default DisputeResolution
