import { conflict, forbidden, missing } from './errors.mjs';
import { testMethod, text } from './validation.mjs';

const transitions = {
  reviewMethodology: { from: 'submitted', to: 'methodology_reviewed', role: 'methodology_reviewer', event: 'effectiveness_methodology_reviewed' },
  performTest: { from: 'methodology_reviewed', to: 'operating_tested', role: 'control_tester', event: 'effectiveness_operating_tested' },
  validateResult: { from: 'operating_tested', to: 'result_validated', role: 'result_validator', event: 'effectiveness_result_validated' },
  authorize: { from: 'result_validated', to: 'authorized', role: 'effectiveness_authority', event: 'effectiveness_authorized' },
  close: { from: 'authorized', to: 'closed', role: 'effectiveness_registrar', event: 'effectiveness_closed' }
};

const timestamp = () => new Date().toISOString();
const requireRole = (actor, role) => { if (!actor?.id || actor.role !== role) throw forbidden(`role ${role} is required`); };
export class EffectivenessService {
  constructor(store) { this.store = store; }
  submit(input, actor, requestId) { requireRole(actor, 'evidence_owner'); const database = this.store.read(); const now = timestamp(); const review = { id: crypto.randomUUID(), supplierId: text(input.supplierId, 'supplier id'), evidenceReference: text(input.evidenceReference, 'evidence reference'), controlObjective: text(input.controlObjective, 'control objective'), testMethod: testMethod(input.testMethod), status: 'submitted', createdAt: now, updatedAt: now, events: [{ type: 'effectiveness_submitted', actorId: actor.id, requestId, at: now }] }; database.reviews.push(review); this.store.write(database); return review; }
  transition(id, action, input, actor, requestId) { const policy = transitions[action]; if (!policy) throw missing('action was not found'); requireRole(actor, policy.role); const database = this.store.read(); const review = database.reviews.find((entry) => entry.id === id); if (!review) throw missing('review was not found'); if (review.status !== policy.from) throw conflict(`review must be ${policy.from}`); const note = text(input.note, 'note'); const now = timestamp(); review.status = policy.to; review.updatedAt = now; review.events.push({ type: policy.event, actorId: actor.id, requestId, note, at: now }); database.reviews = database.reviews.map((entry) => entry.id === id ? review : entry); this.store.write(database); return review; }
  get(id) { const review = this.store.read().reviews.find((entry) => entry.id === id); if (!review) throw missing('review was not found'); return review; }
}
