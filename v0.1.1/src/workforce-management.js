import { GenesysPKCEClient } from './client.js';

/**
 * Delete an adherence adjustment for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} adjustmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementAdherenceAdjustment(client, adjustmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an adherence adjustment for the requested agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} adjustmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementAgentAdherenceAdjustment(client, agentId, adjustmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete business unit
 * 
 * A business unit cannot be deleted if it contains one or more management units
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunit(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes an activity code
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityCodeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitActivitycode(client, businessUnitId, activityCodeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityCodeId' + '}', encodeURIComponent(String(activityCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete adherence adjustments in bulk for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} adjustmentIds
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(client, businessUnitId, adjustmentIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(adjustmentIds)) {
    for (const item of adjustmentIds) {
      if (item !== undefined && item !== null) _query.append('adjustmentIds', String(item));
    }
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an adherence adjustment reason code for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} reasonCodeId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(client, businessUnitId, reasonCodeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'reasonCodeId' + '}', encodeURIComponent(String(reasonCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete adherence adjustment reason codes in bulk for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(client, businessUnitId, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
    }
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete staffing group allocations history created for a capacity plan before the given date
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { beforeDateId?: *, signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistory(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { beforeDateId, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocationshistory';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();
  if (beforeDateId !== undefined && beforeDateId !== null) {
    _query.set('beforeDateId', String(beforeDateId));
  }

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes the planning group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} planningGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitPlanninggroup(client, businessUnitId, planningGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'planningGroupId' + '}', encodeURIComponent(String(planningGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitSchedulebid(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schedule bid group by bid group Id
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitSchedulebidGroup(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Cancel a scheduling run
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} runId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitSchedulingRun(client, businessUnitId, runId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'runId' + '}', encodeURIComponent(String(runId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a service goal template
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} serviceGoalTemplateId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitServicegoaltemplate(client, businessUnitId, serviceGoalTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'serviceGoalTemplateId' + '}', encodeURIComponent(String(serviceGoalTemplateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a staffing group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} staffingGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitStaffinggroup(client, businessUnitId, staffingGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'staffingGroupId' + '}', encodeURIComponent(String(staffingGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a time-off limit object
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitTimeofflimit(client, businessUnitId, timeOffLimitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a time-off plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitTimeoffplan(client, businessUnitId, timeOffPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitWeekSchedule(client, businessUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a short term forecast
 * 
 * Must not be tied to any schedules
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitWeekShorttermforecast(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitWorkplanbid(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a bid group by bid group Id
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementBusinessunitWorkplanbidGroup(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Disable generated calendar link for the current user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementCalendarUrlIcs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/calendar/url/ics';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementManagementunit(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a time off limit object. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffLimitId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementManagementunitTimeofflimit(client, managementUnitId, timeOffLimitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deletes a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementManagementunitTimeoffplan(client, managementUnitId, timeOffPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a work plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementManagementunitWorkplan(client, managementUnitId, workPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanId' + '}', encodeURIComponent(String(workPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete a work plan rotation
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanRotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function deleteWorkforcemanagementManagementunitWorkplanrotation(client, managementUnitId, workPlanRotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanRotationId' + '}', encodeURIComponent(String(workPlanRotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('DELETE', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of UserScheduleAdherence records for the requested users
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherence(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence';

  const _query = new URLSearchParams();
  if (Array.isArray(userId)) {
    for (const item of userId) {
      if (item !== undefined && item !== null) _query.append('userId', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an adherence adjustment for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} adjustmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherenceAdjustment(client, adjustmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an adherence explanation for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} explanationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherenceExplanation(client, explanationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/explanations/{explanationId}';
  _path = _path.replace('{' + 'explanationId' + '}', encodeURIComponent(String(explanationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an adherence explanation operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherenceExplanationsJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/explanations/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Request to fetch the status of the historical adherence bulk job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherenceHistoricalBulkJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/historical/bulk/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of a historical adherence request operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAdherenceHistoricalJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/historical/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an adherence adjustment for the requested agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} adjustmentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAgentAdherenceAdjustment(client, agentId, adjustmentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an adherence explanation
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} explanationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAgentAdherenceExplanation(client, agentId, explanationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/{explanationId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));
  _path = _path.replace('{' + 'explanationId' + '}', encodeURIComponent(String(explanationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the management unit to which the agent belongs
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAgentManagementunit(client, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/managementunit';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Request to fetch the status of the agent adherence job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAgentsMeAdherenceHistoricalJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/me/adherence/historical/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the management unit to which the currently logged in agent belongs
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAgentsMeManagementunit(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/me/managementunit';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an alternative shift offers operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsOffersJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/offers/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an alternative shift search offers operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsOffersSearchJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/offers/search/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get alternative shifts settings from the current logged in agent’s business unit
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get my alternative shift trade by trade ID
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsTrade(client, tradeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/trades/{tradeId}';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of my alternative shifts trades
 * @param {GenesysPKCEClient} client
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsTrades(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/trades';

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an alternative shift trades operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsTradesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/trades/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an alternative shift trade state operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementAlternativeshiftsTradesStateJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/trades/state/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get business unit
 * 
 * Expanding "settings" will retrieve all settings.  All other expands will retrieve only the requested settings field(s).
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { expand?: *, includeSchedulingDefaultMessageSeverities?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunit(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, includeSchedulingDefaultMessageSeverities, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (includeSchedulingDefaultMessageSeverities !== undefined && includeSchedulingDefaultMessageSeverities !== null) {
    _query.set('includeSchedulingDefaultMessageSeverities', String(includeSchedulingDefaultMessageSeverities));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an activity code
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityCodeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivitycode(client, businessUnitId, activityCodeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityCodeId' + '}', encodeURIComponent(String(activityCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get activity codes
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivitycodes(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an activity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplan(client, businessUnitId, activityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an activity plan deletion job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanDeletionsJob(client, businessUnitId, activityPlanId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/deletions/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the latest job for an activity plan in the business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanJobs(client, businessUnitId, activityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a specific occurrence for the activity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrence(client, businessUnitId, activityPlanId, occurrenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an occurrence deletion job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJob(client, businessUnitId, activityPlanId, occurrenceId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/deletions/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a session users deletion job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param {*} sessionId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJob(client, businessUnitId, activityPlanId, occurrenceId, sessionId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/{sessionId}/users/deletions/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an activity plan sessions deletion job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJob(client, businessUnitId, activityPlanId, occurrenceId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/deletions/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all occurrences for an activity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrences(client, businessUnitId, activityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an occurrences deletion job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJob(client, businessUnitId, activityPlanId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/deletions/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an activity plan run job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplanRunsJob(client, businessUnitId, activityPlanId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/runs/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get activity plans
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { state?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplans(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { state, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (state !== undefined && state !== null) {
    _query.set('state', String(state));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the latest job for all activity plans in the business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitActivityplansJobs(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get adherence adjustments in bulk by ID for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} adjustmentIds
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(client, businessUnitId, adjustmentIds, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(adjustmentIds)) {
    for (const item of adjustmentIds) {
      if (item !== undefined && item !== null) _query.append('adjustmentIds', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an async adherence adjustments query job. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get query job history for the logged in user.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an adherence adjustment reason code for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} reasonCodeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(client, businessUnitId, reasonCodeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'reasonCodeId' + '}', encodeURIComponent(String(reasonCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get adherence adjustment reason codes for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get adherence adjustment reason codes in bulk by ID for a business unit. This API can return deleted reason codes.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} ids
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(client, businessUnitId, ids, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(ids)) {
    for (const item of ids) {
      if (item !== undefined && item !== null) _query.append('ids', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get adherence adjustments settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get alternative shifts settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAlternativeshiftsSettings(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get an alternative shifts trade in a business unit for a given trade ID
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} tradeId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAlternativeshiftsTrade(client, businessUnitId, tradeId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/{tradeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of an alternative shift search trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitAlternativeshiftsTradesSearchJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/search/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplan(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a capacity plan's forecast inputs
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { granularity?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplanForecast(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { granularity, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/forecast';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a capacity plan's staffing group allocations
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { granularity?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { granularity, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocations';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a capacity plan's staffing requirements
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplanStaffingrequirements(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffingrequirements';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the latest long term staffing requirements for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { granularity?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecast(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { granularity, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplanning/longtermrequirements/automaticbestmethod/weeks/{weekDateId}/forecasts/{forecastId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (granularity !== undefined && granularity !== null) {
    _query.set('granularity', String(granularity));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of capacity plans for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitCapacityplans(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the status of the given job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitDecisionmetricsJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get intraday planning groups for the given date
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} date
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitIntradayPlanninggroups(client, businessUnitId, date, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/intraday/planninggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (date !== undefined && date !== null) {
    _query.set('date', String(date));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status of the session export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/forecast/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status of the historical export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/historical/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status of the snapshot export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/snapshot/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get all authorized management units in the business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { feature?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitManagementunits(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { feature, divisionId, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/managementunits';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get minimum staffing settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitMinimumstaffingSettings(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/minimumstaffing/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get opportunity details
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} opportunityId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitOpportunity(client, businessUnitId, opportunityId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/{opportunityId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'opportunityId' + '}', encodeURIComponent(String(opportunityId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a planning group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} planningGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitPlanninggroup(client, businessUnitId, planningGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'planningGroupId' + '}', encodeURIComponent(String(planningGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets list of planning groups
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitPlanninggroups(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulebid(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a schedule bid group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulebidGroup(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get agents schedule bid preferences for a bid group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { forceDownloadService?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulebidGroupPreferences(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}/preferences';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get summary of bid groups that belong to a schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulebidGroupsSummary(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/summary';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of schedule bids
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulebids(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get scheduler settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulerSettings(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduler/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a scheduling run
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} runId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulingRun(client, businessUnitId, runId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'runId' + '}', encodeURIComponent(String(runId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the result of a rescheduling operation
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} runId
 * @param {*} managementUnitIds
 * @param {*} expand
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulingRunResult(client, businessUnitId, runId, managementUnitIds, expand, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId}/result';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'runId' + '}', encodeURIComponent(String(runId)));

  const _query = new URLSearchParams();
  if (Array.isArray(managementUnitIds)) {
    for (const item of managementUnitIds) {
      if (item !== undefined && item !== null) _query.append('managementUnitIds', String(item));
    }
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of scheduling runs
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitSchedulingRuns(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a service goal template
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} serviceGoalTemplateId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitServicegoaltemplate(client, businessUnitId, serviceGoalTemplateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'serviceGoalTemplateId' + '}', encodeURIComponent(String(serviceGoalTemplateId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets list of service goal templates
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitServicegoaltemplates(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View results of the evaluate shift trades in a management unit per week operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitShifttradingTradesEvaluateJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View results of the query shift trades in a management unit per user operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitShifttradingTradesQueryJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/query/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View results of bulk update trades states operation. Only the user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitShifttradingTradesStateBulkJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/state/bulk/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of potential shift trade matches for the current user. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View results of the retrieve the summary of shift trades in a matched state per week operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitShifttradingWeeksSummaryJob(client, businessUnitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a staffing group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} staffingGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitStaffinggroup(client, businessUnitId, staffingGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'staffingGroupId' + '}', encodeURIComponent(String(staffingGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of staffing groups
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { managementUnitId?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitStaffinggroups(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { managementUnitId, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (managementUnitId !== undefined && managementUnitId !== null) {
    _query.set('managementUnitId', String(managementUnitId));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a time-off limit object
 * 
 * Returns properties of time-off limit object, but not daily values
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeofflimit(client, businessUnitId, timeOffLimitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the convert time-off limit granularity job operation. Only the user who started the operation can query the status.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJob(client, businessUnitId, timeOffLimitId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion/jobs/{jobId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the list of convert time-off limit granularity job operation.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param { statuses?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeofflimitGranularityconversionJobs(client, businessUnitId, timeOffLimitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { statuses, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();
  if (statuses !== undefined && statuses !== null) {
    _query.set('statuses', String(statuses));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of time-off limit objects
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { managementUnitId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeofflimits(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { managementUnitId, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (managementUnitId !== undefined && managementUnitId !== null) {
    _query.set('managementUnitId', String(managementUnitId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a time-off plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeoffplan(client, businessUnitId, timeOffPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of time-off plans
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { managementUnitId?: *, forceDownloadService?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitTimeoffplans(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { managementUnitId, forceDownloadService, expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (managementUnitId !== undefined && managementUnitId !== null) {
    _query.set('managementUnitId', String(managementUnitId));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get users in the business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { managementUnitIds?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitUsers(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { managementUnitIds, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/users';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(managementUnitIds)) {
    for (const item of managementUnitIds) {
      if (item !== undefined && item !== null) _query.append('managementUnitIds', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the metadata for the schedule, describing which management units and agents are in the scheduleSchedule data can then be loaded with the query route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekSchedule(client, businessUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the generation results for a generated schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekScheduleGenerationresults(client, businessUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/generationresults';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the headcount forecast by planning group for the schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { forceDownload?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekScheduleHeadcountforecast(client, businessUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownload, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/headcountforecast';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();
  if (forceDownload !== undefined && forceDownload !== null) {
    _query.set('forceDownload', String(forceDownload));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Loads agent's schedule history.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekScheduleHistoryAgent(client, businessUnitId, weekId, scheduleId, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/history/agents/{agentId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the performance prediction for the associated schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictions(client, businessUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get recalculated performance prediction result
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} recalculationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculation(client, businessUnitId, weekId, scheduleId, recalculationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations/{recalculationId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));
  _path = _path.replace('{' + 'recalculationId' + '}', encodeURIComponent(String(recalculationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the list of week schedules for the specified week
 * 
 * Use "recent" (without quotes) for the `weekId` path parameter to fetch all schedules for up to +/- 26 weeks from the current date. Response will include any schedule which spans the specified week
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param { earliestWeekDate?: *, latestWeekDate?: *, includeOnlyPublished?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekSchedules(client, businessUnitId, weekId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { earliestWeekDate, latestWeekDate, includeOnlyPublished, expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();
  if (earliestWeekDate !== undefined && earliestWeekDate !== null) {
    _query.set('earliestWeekDate', String(earliestWeekDate));
  }
  if (latestWeekDate !== undefined && latestWeekDate !== null) {
    _query.set('latestWeekDate', String(latestWeekDate));
  }
  if (includeOnlyPublished !== undefined && includeOnlyPublished !== null) {
    _query.set('includeOnlyPublished', String(includeOnlyPublished));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a short term forecast
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecast(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the result of a short term forecast calculation
 * 
 * Includes modifications unless you pass the doNotApplyModifications query parameter
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { weekNumber?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecastData(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { weekNumber, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/data';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (weekNumber !== undefined && weekNumber !== null) {
    _query.set('weekNumber', String(weekNumber));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the forecast generation results
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecastGenerationresults(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/generationresults';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the result of a long term forecast calculation
 * 
 * Includes modifications unless you pass the doNotApplyModifications query parameter
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecastLongtermforecastdata(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/longtermforecastdata';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the forecast planning group snapshot
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecastPlanninggroups(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/planninggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the staffing requirement by planning group for a forecast
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { weekNumbers?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecastStaffingrequirement(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { weekNumbers, expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/staffingrequirement';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (Array.isArray(weekNumbers)) {
    for (const item of weekNumbers) {
      if (item !== undefined && item !== null) _query.append('weekNumbers', String(item));
    }
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get short term forecasts
 * 
 * Use "recent" (without quotes) for the `weekDateId` path parameter to fetch all forecasts for up to +/- 26 weeks from the current date. Response will include any forecast which spans the specified week
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWeekShorttermforecasts(client, businessUnitId, weekDateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWorkplanbid(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a bid group by bid group Id
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWorkplanbidGroup(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the work plan preferences of all the agents in the work plan bid group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(client, businessUnitId, bidId, bidGroupId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}/preferences';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get summary of bid groups that belong to a work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWorkplanbidGroupsSummary(client, businessUnitId, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/summary';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get list of work plan bids
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitWorkplanbids(client, businessUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get business units
 * @param {GenesysPKCEClient} client
 * @param { feature?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { feature, divisionId, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/businessunits';

  const _query = new URLSearchParams();
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get business units across divisions
 * @param {GenesysPKCEClient} client
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementBusinessunitsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/businessunits/divisionviews';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get ics formatted calendar based on shareable link
 * @param {GenesysPKCEClient} client
 * @param {*} calendarId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementCalendarDataIcs(client, calendarId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/calendar/data/ics';

  const _query = new URLSearchParams();
  if (calendarId !== undefined && calendarId !== null) {
    _query.set('calendarId', String(calendarId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get existing calendar link for the current user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementCalendarUrlIcs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/calendar/url/ics';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves delete job status for historical data imports associated with the job id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementHistoricaldataBulkRemoveJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/historicaldata/bulk/remove/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves all delete job status for historical data
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementHistoricaldataBulkRemoveJobs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/historicaldata/bulk/remove/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves status of the historical data imports of the organization
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementHistoricaldataImportstatus(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/historicaldata/importstatus';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves status of the historical data imports associated with job id
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementHistoricaldataImportstatusJobId(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/historicaldata/importstatus/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get integrations
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementIntegrationsHris(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/integrations/hris';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the results of time off types job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementIntegrationsHrisTimeofftypesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/integrations/hris/timeofftypes/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get management unit
 * 
 * settings.shortTermForecasting is deprecated and now lives on the business unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunit(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated: Instead use /api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes. Get the list of activity codes
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitActivitycodes(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/activitycodes';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of user schedule adherence records for the requested management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitAdherence(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/adherence';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get data for agent in the management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} agentId
 * @param { excludeCapabilities?: *, expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitAgent(client, managementUnitId, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { excludeCapabilities, expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/{agentId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();
  if (excludeCapabilities !== undefined && excludeCapabilities !== null) {
    _query.set('excludeCapabilities', String(excludeCapabilities));
  }
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all the shift trades for a given agent
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/trades/query/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} agentId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitAgentShifttrades(client, managementUnitId, agentId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/{agentId}/shifttrades';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the decision metrics of all user in given management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitDecisionmetrics(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/decisionmetrics';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get admin self-scheduling settings for a management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitSelfscheduleSettings(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/selfschedule/settings';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a summary of all shift trades in the matched state
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitShifttradesMatched(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/shifttrades/matched';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets list of users available for whom you can send direct shift trade requests
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitShifttradesUsers(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/shifttrades/users';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a time off limit object
 * 
 * Returns properties of time off limit object, but not daily values. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffLimitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitTimeofflimit(client, managementUnitId, timeOffLimitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of time off limit objects under management unit.
 * 
 * Currently only one time off limit object is allowed under management unit, so the list contains either 0 or 1 element. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitTimeofflimits(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitTimeoffplan(client, managementUnitId, timeOffPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets a list of time off plans. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitTimeoffplans(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a time off request
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} timeOffRequestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitUserTimeoffrequest(client, managementUnitId, userId, timeOffRequestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Retrieves time off limit, allocated and waitlisted values according to specific time off request
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} timeOffRequestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitUserTimeoffrequestTimeofflimits(client, managementUnitId, userId, timeOffRequestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}/timeofflimits';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of time off requests for a given user
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitUserTimeoffrequests(client, managementUnitId, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get users in the management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitUsers(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated.  Use the equivalent business unit resource instead. Get a week schedule
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param { expand?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWeekSchedule(client, managementUnitId, weekId, scheduleId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekId}/schedules/{scheduleId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Deprecated.  Use the equivalent business unit resource instead. Get the list of schedules in a week in management unit
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekId
 * @param { includeOnlyPublished?: *, earliestWeekDate?: *, latestWeekDate?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWeekSchedules(client, managementUnitId, weekId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeOnlyPublished, earliestWeekDate, latestWeekDate, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekId}/schedules';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();
  if (includeOnlyPublished !== undefined && includeOnlyPublished !== null) {
    _query.set('includeOnlyPublished', String(includeOnlyPublished));
  }
  if (earliestWeekDate !== undefined && earliestWeekDate !== null) {
    _query.set('earliestWeekDate', String(earliestWeekDate));
  }
  if (latestWeekDate !== undefined && latestWeekDate !== null) {
    _query.set('latestWeekDate', String(latestWeekDate));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all the shift trades for a given week
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param { evaluateMatches?: *, includeCrossWeekShifts?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWeekShifttrades(client, managementUnitId, weekDateId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { evaluateMatches, includeCrossWeekShifts, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();
  if (evaluateMatches !== undefined && evaluateMatches !== null) {
    _query.set('evaluateMatches', String(evaluateMatches));
  }
  if (includeCrossWeekShifts !== undefined && includeCrossWeekShifts !== null) {
    _query.set('includeCrossWeekShifts', String(includeCrossWeekShifts));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a work plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanId
 * @param { includeOnly?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWorkplan(client, managementUnitId, workPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeOnly, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanId' + '}', encodeURIComponent(String(workPlanId)));

  const _query = new URLSearchParams();
  if (Array.isArray(includeOnly)) {
    for (const item of includeOnly) {
      if (item !== undefined && item !== null) _query.append('includeOnly', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a work plan rotation
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanRotationId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWorkplanrotation(client, managementUnitId, workPlanRotationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanRotationId' + '}', encodeURIComponent(String(workPlanRotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get work plan rotations
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWorkplanrotations(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get work plans
 * 
 * "expand=details" is deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param { expand?: *, exclude?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitWorkplans(client, managementUnitId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, exclude, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }
  if (Array.isArray(exclude)) {
    for (const item of exclude) {
      if (item !== undefined && item !== null) _query.append('exclude', String(item));
    }
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get management units
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, feature?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunits(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { pageSize, pageNumber, expand, feature, divisionId, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/managementunits';

  const _query = new URLSearchParams();
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }
  if (pageNumber !== undefined && pageNumber !== null) {
    _query.set('pageNumber', String(pageNumber));
  }
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (feature !== undefined && feature !== null) {
    _query.set('feature', String(feature));
  }
  if (divisionId !== undefined && divisionId !== null) {
    _query.set('divisionId', String(divisionId));
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Fetches all pages for getWorkforcemanagementManagementunits and returns the combined entities array.
 * @param {GenesysPKCEClient} client
 * @param { pageSize?: *, pageNumber?: *, expand?: *, feature?: *, divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitsAllPages(client, options = {}) {
  const allEntities = [];
  let pageNumber = 1;
  let pageCount = 1;

  while (pageNumber <= pageCount) {
    const nextOpts = { ...(options || {}), pageNumber };
    const page = await getWorkforcemanagementManagementunits(client, nextOpts);
    if (Array.isArray(page?.entities)) {
      allEntities.push(...page.entities);
    }
    pageCount = typeof page?.pageCount === 'number' && page.pageCount > 0 ? page.pageCount : 1;
    const reportedPage = typeof page?.pageNumber === 'number' && page.pageNumber > 0 ? page.pageNumber : pageNumber;
    pageNumber = reportedPage + 1;
  }

  return allEntities;
}

/**
 * Get management units across divisions
 * @param {GenesysPKCEClient} client
 * @param { divisionId?: *, signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementManagementunitsDivisionviews(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { divisionId, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/managementunits/divisionviews';

  const _query = new URLSearchParams();
  if (Array.isArray(divisionId)) {
    for (const item of divisionId) {
      if (item !== undefined && item !== null) _query.append('divisionId', String(item));
    }
  }

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of notifications for the current user
 * 
 * Notifications are only initially sent if you have the relevant Notify and Edit permissions
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementNotifications(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/notifications';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an agent's schedule bidding preference
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSchedulebidPreference(client, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/schedulebids/{bidId}/preference';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an agent's schedule sets for a bid
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSchedulebidSchedulesets(client, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/schedulebids/{bidId}/schedulesets';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the list of schedule bids that belong to an agent. It will fetch an open bid or upcoming bid or a bid that is closed recently
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSchedulebids(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/schedulebids';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get status of the scheduling job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSchedulingjob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/schedulingjobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Lookup a single agent activity move based on its identifier
 * @param {GenesysPKCEClient} client
 * @param {*} activityMoveId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSelfscheduleActivitymove(client, activityMoveId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/selfschedule/activitymoves/{activityMoveId}';
  _path = _path.replace('{' + 'activityMoveId' + '}', encodeURIComponent(String(activityMoveId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of create self-schedule activity move operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSelfscheduleJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/selfschedule/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of self-schedule search for best time for offer operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSelfscheduleOffersJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/selfschedule/offers/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query self-schedule activity moves for agent
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSelfscheduleQuery(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/selfschedule/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Agent gets the self-schedule management unit settings.
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementSelfscheduleSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/selfschedule/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets all of my shift trades
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/mine/query/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttrades(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/shifttrades';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of update trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttradingTradeJob(client, tradeId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/jobs/{jobId}';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of match shift trade operation. Only the receiving user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttradingTradeMatchJob(client, tradeId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/match/jobs/{jobId}';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of update trade state operation. Only the user who started the operation can query the status.
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttradingTradeStateJob(client, tradeId, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/state/jobs/{jobId}';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View result of create trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttradingTradesJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * View results of retrieve all my shift trade operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShifttradingTradesMineQueryJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/mine/query/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Request to fetch the status of the historical shrinkage query
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementShrinkageJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shrinkage/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of user schedule adherence records for the requested team
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTeamAdherence(client, teamId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/teams/{teamId}/adherence';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the results of time off types job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTimeoffbalanceJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffbalance/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a time off request for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} timeOffRequestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTimeoffrequest(client, timeOffRequestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId}';
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get the daily waitlist positions of a time off request for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} timeOffRequestId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTimeoffrequestWaitlistpositions(client, timeOffRequestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId}/waitlistpositions';
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get a list of time off requests for the current user
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTimeoffrequests(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeoffrequests';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query the status of time-off request evaluation job operation. Only the user who started the operation can query the status
 * 
 * Job details are only retained if the initial request returned a 202 ACCEPTED response
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementTimeoffrequestsEvaluateJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffrequests/evaluate/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get availability management unit's settings for agent
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementUnavailabletimesSettings(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/unavailabletimes/settings';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Query agent unavailable times validation job
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementUnavailabletimesValidationJob(client, jobId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/unavailabletimes/validation/jobs/{jobId}';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get work plan bid ranks for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementUserWorkplanbidranks(client, userId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/users/{userId}/workplanbidranks';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an agent's work plan bidding preference
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementWorkplanbidPreferences(client, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/workplanbids/{bidId}/preferences';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets an agent's work plans for a bid
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementWorkplanbidWorkplans(client, bidId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/workplanbids/{bidId}/workplans';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Gets the list of work plan bids that belong to an agent
 * @param {GenesysPKCEClient} client
 * @param { signal?: AbortSignal } [options]
 */
export async function getWorkforcemanagementWorkplanbids(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/workplanbids';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('GET', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Update an adherence adjustment for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} adjustmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAdherenceAdjustment(client, adjustmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an adherence adjustment for the requested agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} adjustmentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAgentAdherenceAdjustment(client, agentId, adjustmentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));
  _path = _path.replace('{' + 'adjustmentId' + '}', encodeURIComponent(String(adjustmentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an adherence explanation
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} explanationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAgentAdherenceExplanation(client, agentId, explanationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/{explanationId}';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));
  _path = _path.replace('{' + 'explanationId' + '}', encodeURIComponent(String(explanationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update unavailable times for the requested agent
 * 
 * Large requests will be partitioned into multiple internal processing batches. Validation will occur against each internal batch independently rather than against the final combined state represented by the entire request
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAgentUnavailabletimes(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/unavailabletimes';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update my alternative shifts trade by trade ID
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAlternativeshiftsTrade(client, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/alternativeshifts/trades/{tradeId}';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk update alternative shift trade states
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementAlternativeshiftsTradesStateJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/trades/state/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { includeSchedulingDefaultMessageSeverities?: *, signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunit(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeSchedulingDefaultMessageSeverities, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (includeSchedulingDefaultMessageSeverities !== undefined && includeSchedulingDefaultMessageSeverities !== null) {
    _query.set('includeSchedulingDefaultMessageSeverities', String(includeSchedulingDefaultMessageSeverities));
  }

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an activity code
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityCodeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitActivitycode(client, businessUnitId, activityCodeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/{activityCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityCodeId' + '}', encodeURIComponent(String(activityCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update multiple activity codes
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitActivitycodesBulk(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an activity plan
 * 
 * If a job associated with the activity plan is in 'Processing' state the activity plan cannot be updated
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitActivityplan(client, businessUnitId, activityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update adherence adjustments in bulk for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsBulk(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an adherence adjustment reason code for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} reasonCodeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncode(client, businessUnitId, reasonCodeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/{reasonCodeId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'reasonCodeId' + '}', encodeURIComponent(String(reasonCodeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update adherence adjustment reason codes in bulk for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update adherence adjustments settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitAdherenceAdjustmentsSettings(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update alternative shifts settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitAlternativeshiftsSettings(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a capacity plan configuration
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitCapacityplan(client, businessUnitId, capacityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update minimum staffing settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitMinimumstaffingSettings(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/minimumstaffing/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update the opportunity
 * 
 * Only opportunities with Draft status can be updated.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} opportunityId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitOpportunity(client, businessUnitId, opportunityId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/{opportunityId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'opportunityId' + '}', encodeURIComponent(String(opportunityId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates the planning group
 * 
 * If the request body contains queue references in route paths, routing:queue:view is required in each referenced queue's division.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} planningGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitPlanninggroup(client, businessUnitId, planningGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups/{planningGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'planningGroupId' + '}', encodeURIComponent(String(planningGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitSchedulebid(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a schedule bid group by bid group Id
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitSchedulebidGroup(client, businessUnitId, bidId, bidGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Overrides the assigned schedule bid for the specified agents
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitSchedulebidGroupPreferences(client, businessUnitId, bidId, bidGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups/{bidGroupId}/preferences';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update scheduler settings for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitSchedulerSettings(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduler/settings';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Mark a schedule run as applied
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} runId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitSchedulingRun(client, businessUnitId, runId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/scheduling/runs/{runId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'runId' + '}', encodeURIComponent(String(runId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a service goal template
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} serviceGoalTemplateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitServicegoaltemplate(client, businessUnitId, serviceGoalTemplateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates/{serviceGoalTemplateId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'serviceGoalTemplateId' + '}', encodeURIComponent(String(serviceGoalTemplateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a staffing group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} staffingGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitStaffinggroup(client, businessUnitId, staffingGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/{staffingGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'staffingGroupId' + '}', encodeURIComponent(String(staffingGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a time-off plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitTimeoffplan(client, businessUnitId, timeOffPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitWorkplanbid(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a bid group by bid group Id
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitWorkplanbidGroup(client, businessUnitId, bidId, bidGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Overrides the assigned work plan for the specified agents
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} bidGroupId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementBusinessunitWorkplanbidGroupPreferences(client, businessUnitId, bidId, bidGroupId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups/{bidGroupId}/preferences';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));
  _path = _path.replace('{' + 'bidGroupId' + '}', encodeURIComponent(String(bidGroupId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update the requested management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunit(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update agent configurations
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitAgents(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agents';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates agent work plan configuration
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitAgentsWorkplansBulk(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/workplans/bulk';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update admin self-scheduling settings for a management unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitSelfscheduleSettings(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/selfschedule/settings';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a time off limit object.
 * 
 * Updates time off limit object properties, but not daily values. Deprecated: Updating defaultLimitMinutes is no longer supported
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitTimeofflimit(client, managementUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans/{timeOffPlanId} instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitTimeoffplan(client, managementUnitId, timeOffPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans/{timeOffPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffPlanId' + '}', encodeURIComponent(String(timeOffPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Set integration status for a time off request.
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffRequestId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitTimeoffrequestUserIntegrationstatus(client, managementUnitId, timeOffRequestId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/{timeOffRequestId}/users/{userId}/integrationstatus';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update management unit availability settings
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitUnavailabletimesSettings(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/unavailabletimes/settings';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a time off request
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} timeOffRequestId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitUserTimeoffrequest(client, managementUnitId, userId, timeOffRequestId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a shift trade. This route can only be called by the initiating agent
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/{tradeId}/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param {*} tradeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitWeekShifttrade(client, managementUnitId, weekDateId, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/{tradeId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a work plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanId
 * @param {*} body
 * @param { validationMode?: *, signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitWorkplan(client, managementUnitId, workPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { validationMode, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanId' + '}', encodeURIComponent(String(workPlanId)));

  const _query = new URLSearchParams();
  if (validationMode !== undefined && validationMode !== null) {
    _query.set('validationMode', String(validationMode));
  }

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a work plan rotation
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanRotationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementManagementunitWorkplanrotation(client, managementUnitId, workPlanRotationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId}';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanRotationId' + '}', encodeURIComponent(String(workPlanRotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update a time off request for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} timeOffRequestId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementTimeoffrequest(client, timeOffRequestId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffrequests/{timeOffRequestId}';
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update status of time-off request evaluation job operation
 * 
 * This endpoint acknowledges the cancellation request, but does not wait for the job to stop. A successful response only indicates that the cancellation has been requested. The job may continue running until it reaches a cancellation point and terminates
 * @param {GenesysPKCEClient} client
 * @param {*} jobId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementTimeoffrequestsEvaluateJobStatus(client, jobId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/timeoffrequests/evaluate/jobs/{jobId}/status';
  _path = _path.replace('{' + 'jobId' + '}', encodeURIComponent(String(jobId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update agent unavailable times
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementUnavailabletimes(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/unavailabletimes';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update work plan bid ranks for a user
 * @param {GenesysPKCEClient} client
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementUserWorkplanbidranks(client, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/users/{userId}/workplanbidranks';
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update bulk work plan bid ranks on users. Max 50 users can be updated at a time.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementUsersWorkplanbidranksBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/users/workplanbidranks/bulk';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an agent's work plan bidding preference
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function patchWorkforcemanagementWorkplanbidPreferences(client, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/workplanbids/{bidId}/preferences';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PATCH', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Submit an adherence adjustment for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAdherenceAdjustments(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence/adjustments';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence adjustments for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAdherenceAdjustmentsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence/adjustments/query';

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Submit an adherence explanation for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAdherenceExplanations(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence/explanations';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence explanations for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAdherenceExplanationsQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence/explanations/query';

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a historical adherence report in bulk
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAdherenceHistoricalBulk(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/adherence/historical/bulk';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Submit an adherence adjustment on behalf of the requested agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentAdherenceAdjustments(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence adjustments for the requested agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentAdherenceAdjustmentsQuery(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/query';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add an adherence explanation for the requested user
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentAdherenceExplanations(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/explanations';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence explanations for the given agent across a specified range
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentAdherenceExplanationsQuery(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/adherence/explanations/query';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get agent unavailable times
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentUnavailabletimesQuery(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/unavailabletimes/query';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Move agents in and out of management unit
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgents(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query integrations for agents
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsIntegrationsHrisQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/integrations/hris/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request an agent historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days when the expand query parameter includes any of the following: exceptionInfo, actuals, scheduledActivities
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsMeAdherenceHistoricalJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/me/adherence/historical/jobs';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get agent possible work shifts for requested time frame
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsMePossibleworkshifts(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/me/possibleworkshifts';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk add enrollments to opportunities for the authenticated agent
 * 
 * Allows an agent to enroll in opportunities. This endpoint can return partial success.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkAdd(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/opportunities/enrollments/bulk/add';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk update enrollment status for the authenticated agent
 * 
 * Allows an agent to update the status of their enrollments (e.g. withdraw). Returns partial success if some enrollments cannot be updated.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsOpportunitiesEnrollmentsBulkStatusesUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/opportunities/enrollments/bulk/statuses/update';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query opportunities for the authenticated agent
 * 
 * Queries within the specified date range. Each opportunity includes the agent's enrollment details if they have enrolled.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentsOpportunitiesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, forceDownloadService, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agents/opportunities/query';

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Fetch agent schedules for the logged in user's management unit
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentschedulesManagementunitsMine(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agentschedules/managementunits/mine';

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get published schedule for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAgentschedulesMine(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/agentschedules/mine';

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a list of alternative shift offers for a given schedule
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAlternativeshiftsOffersJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/offers/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a search of alternative shift offers for a given shift
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAlternativeshiftsOffersSearchJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/offers/search/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create my alternative shift trade using an existing offer's jobId
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementAlternativeshiftsTrades(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/alternativeshifts/trades';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new activity code
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivitycodes(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activitycodes';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Delete an activity plan
 * 
 * Triggers a job to delete the activity plan. No further changes to the activity plan can be made
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanDeletionsJobs(client, businessUnitId, activityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/deletions/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete an occurrence for the activity plan
 * 
 * Triggers a job to delete an occurrence of the activity plan. The activity plan cannot be updated until the job completes
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanOccurrenceDeletionsJobs(client, businessUnitId, activityPlanId, occurrenceId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/deletions/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Triggers a job to delete users from a session in the activity plan occurrence
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param {*} sessionId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionUsersDeletionsJobs(client, businessUnitId, activityPlanId, occurrenceId, sessionId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/{sessionId}/users/deletions/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));
  _path = _path.replace('{' + 'sessionId' + '}', encodeURIComponent(String(sessionId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Triggers a job to delete sessions for the activity plan occurrence
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} occurrenceId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanOccurrenceSessionsDeletionsJobs(client, businessUnitId, activityPlanId, occurrenceId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/{occurrenceId}/sessions/deletions/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));
  _path = _path.replace('{' + 'occurrenceId' + '}', encodeURIComponent(String(occurrenceId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Delete occurrences for the activity plan
 * 
 * Triggers a job to delete occurrences of the activity plan. The activity plan cannot be updated until the job completes
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanOccurrencesDeletionsJobs(client, businessUnitId, activityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/occurrences/deletions/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Run an activity plan manually
 * 
 * Triggers a job running the activity plan. The activity plan cannot be updated until the job completes
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} activityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplanRunsJobs(client, businessUnitId, activityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans/{activityPlanId}/runs/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'activityPlanId' + '}', encodeURIComponent(String(activityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create an activity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitActivityplans(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/activityplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence adjustments for a business unit. Results will be returned using cursor pagination
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { before?: *, after?: *, pageSize?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { before, after, pageSize, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (before !== undefined && before !== null) {
    _query.set('before', String(before));
  }
  if (after !== undefined && after !== null) {
    _query.set('after', String(after));
  }
  if (pageSize !== undefined && pageSize !== null) {
    _query.set('pageSize', String(pageSize));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates an async query job for adherence adjustments in a business unit.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAdherenceAdjustmentsQueryJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/query/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create an adherence adjustment reason code for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodes(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create adherence adjustment reason codes in bulk for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAdherenceAdjustmentsReasoncodesBulk(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/reasoncodes/bulk';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query adherence explanations across an entire business unit for the requested period
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAdherenceExplanationsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/explanations/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Search published schedules
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAgentschedulesSearch(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/agentschedules/search';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * List alternative shifts trades for a given management unit or agent
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitAlternativeshiftsTradesSearch(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/alternativeshifts/trades/search';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Copy a capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplanCopy(client, businessUnitId, capacityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/copy';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Regenerate requirements for capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplanRequirementGenerate(client, businessUnitId, capacityPlanId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/requirement/generate';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create staffing group allocations for a capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocations(client, businessUnitId, capacityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocations';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query staffing groups allocations history for a capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} capacityPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplanStaffinggroupallocationshistoryQuery(client, businessUnitId, capacityPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/{capacityPlanId}/staffinggroupallocationshistory/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'capacityPlanId' + '}', encodeURIComponent(String(capacityPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Force regenerate the latest long term staffing requirements for a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplanningLongtermrequirementsAutomaticbestmethodWeekForecastForceregenerate(client, businessUnitId, weekDateId, forecastId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplanning/longtermrequirements/automaticbestmethod/weeks/{weekDateId}/forecasts/{forecastId}/forceregenerate';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Create a new capacity plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplans(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Delete capacity plans in a business unit
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplansBulkRemove(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/bulk/remove';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates signed upload URLs for importing hourly and daily forecasts for a capacity plan
 * 
 * Returns two upload URLs, one for the hourly forecast and one for the daily forecast. Once both uploads are complete, call POST /capacityplans (new capacity plan) or PATCH /capacityplans/{capacityPlanId} (existing capacity plan) or POST /capacityplans/{capacityPlanId}/copy (copy capacity plan) with both upload keys in importedForecast
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitCapacityplansForecastUploadurls(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/capacityplans/forecast/uploadurls';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Initiates the decision metrics update process
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitDecisionmetricsUpdate(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/update';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a signed upload URL for updating decision metrics
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitDecisionmetricsUpdateUploadurl(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/decisionmetrics/update/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get intraday data for the given date for the requested planningGroupIds
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitIntraday(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/intraday';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a session export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportForecastJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/forecast/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a historical export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportHistoricalJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/historical/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a snapshot export job
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitMainforecastContinuousforecastSessionExportSnapshotJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/mainforecast/continuousforecast/session/export/snapshot/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk add opportunities
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesBulkAdd(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/add';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk publish opportunities
 * 
 * Published opportunities become available for agent enrollment when they open. Returns partial success if some opportunities cannot be published.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesBulkPublish(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/publish';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk remove opportunities
 * 
 * This operation is permanent and cannot be undone. Returns partial success if some opportunities cannot be removed.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesBulkRemove(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/remove';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk update opportunities status
 * 
 * If status is Closed, pending enrollments are automatically denied; approved enrollments remain in schedules. Returns partial success if some opportunities cannot be updated.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesBulkStatusesUpdate(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/bulk/statuses/update';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk update enrollment status
 * 
 * Updates the status of enrollments (approve/deny). Returns partial success if some enrollments cannot be updated.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsBulkStatusesUpdate(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/enrollments/bulk/statuses/update';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query enrollments
 * 
 * For more information about opportunities, use the expand parameter.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { expand?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesEnrollmentsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/enrollments/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (expand !== undefined && expand !== null) {
    _query.set('expand', String(expand));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query opportunities by external activity IDs
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesExternalactivitiesQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/externalactivities/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query opportunities within the specified date range
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitOpportunitiesQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/opportunities/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Adds a new planning group
 * 
 * If the request body contains queue references in route paths, routing:queue:view is required in each referenced queue's division.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitPlanninggroups(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/planninggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Copy a schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitSchedulebidCopy(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/copy';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add a bid group in a given schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitSchedulebidGroups(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/{bidId}/groups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new schedule bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitSchedulebids(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Fetch all the agents with effective schedule set for the given BU
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitSchedulebidsEffectiveschedulesets(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/schedulebids/effectiveschedulesets';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Adds a new service goal template
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitServicegoaltemplates(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/servicegoaltemplates';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Queries and evaluates against shift trade configuration shift trades in a management unit per week
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitShifttradingTradesEvaluateJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/evaluate/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Queries shift trades in a management unit per user
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitShifttradingTradesQueryJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/query/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Bulk update multiple trade states. Permits a supervisor to approve or deny multiple trades.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitShifttradingTradesStateBulkJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/trades/state/bulk/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Start an async job to find potential shift trade matches for the current receiving user
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitShifttradingUnmatchedSearchJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves the summary of shift trades in a matched state per week
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitShifttradingWeeksSummaryJobs(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/shifttrading/weeks/summary/jobs';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a new staffing group
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitStaffinggroups(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Gets a list of planning group to staffing groups list association
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitStaffinggroupsPlanninggroupsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/planninggroups/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Gets staffing group associations for a list of user IDs
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitStaffinggroupsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/staffinggroups/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Converts existing time-off limit to another granularity.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimitGranularityconversion(client, businessUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/granularityconversion';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Starts importing the uploaded time-off limit values
 * 
 * Call after uploading the time-off limit values data to the url supplied by the /import/uploadurl route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimitValuesImport(client, businessUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/import';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a signed upload URL for importing values into time-off limit
 * 
 * Once the upload is complete, call the /import route to start the import process
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimitValuesImportUploadurl(client, businessUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/import/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves time-off limit related values based on a given set of filters.
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimitValuesQuery(client, businessUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a new time-off limit object
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimits(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves time-off limit related values based on a given set of filters. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeofflimitsValuesQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/values/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a new time-off plan
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitTimeoffplans(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get agent schedule generation unavailable times
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitUnavailabletimesSchedulesQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/unavailabletimes/schedules/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query availability management units settings
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitUnavailabletimesSettingsQuery(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/unavailabletimes/settings/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Loads agent schedule data from the schedule. Used in combination with the metadata route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekScheduleAgentschedulesQuery(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/agentschedules/query';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Copy a schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekScheduleCopy(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/copy';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a daily recalculation of the performance prediction for the associated schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculations(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Upload daily activity changes to be able to request a performance prediction recalculation
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedulePerformancepredictionsRecalculationsUploadurl(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/performancepredictions/recalculations/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Start a rescheduling run
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekScheduleReschedule(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/reschedule';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Starts processing a schedule update
 * 
 * Call after uploading the schedule data to the url supplied by the /update/uploadurl route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekScheduleUpdate(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/update';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a signed upload URL for updating a schedule
 * 
 * Once the upload is complete, call the /{scheduleId}/update route to start the schedule update process
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} scheduleId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekScheduleUpdateUploadurl(client, businessUnitId, weekId, scheduleId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/{scheduleId}/update/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));
  _path = _path.replace('{' + 'scheduleId' + '}', encodeURIComponent(String(scheduleId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a blank schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedules(client, businessUnitId, weekId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Generate a schedule
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedulesGenerate(client, businessUnitId, weekId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/generate';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Starts processing a schedule import
 * 
 * Call after uploading the schedule data to the url supplied by the /import/uploadurl route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedulesImport(client, businessUnitId, weekId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/import';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a signed upload URL for importing a schedule
 * 
 * Once the upload is complete, call the /import route to start the schedule import process
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekSchedulesImportUploadurl(client, businessUnitId, weekId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekId}/schedules/import/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekId' + '}', encodeURIComponent(String(weekId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Copy a short term forecast
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} forecastId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekShorttermforecastCopy(client, businessUnitId, weekDateId, forecastId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/{forecastId}/copy';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'forecastId' + '}', encodeURIComponent(String(forecastId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Generate a short term forecast
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekShorttermforecastsGenerate(client, businessUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/generate';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Starts importing the uploaded short term forecast
 * 
 * Call after uploading the forecast data to the url supplied by the /import/uploadurl route
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekShorttermforecastsImport(client, businessUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/import';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a signed upload URL for importing a short term forecast
 * 
 * Once the upload is complete, call the /import route to start the short term forecast import process
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWeekShorttermforecastsImportUploadurl(client, businessUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/weeks/{weekDateId}/shorttermforecasts/import/uploadurl';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Copy a work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWorkplanbidCopy(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/copy';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add a bid group in a given work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWorkplanbidGroups(client, businessUnitId, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids/{bidId}/groups';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new work plan bid
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunitWorkplanbids(client, businessUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/workplanbids';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add a new business unit
 * 
 * It may take a minute or two for a new business unit to be available for api operations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { includeSchedulingDefaultMessageSeverities?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementBusinessunits(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeSchedulingDefaultMessageSeverities, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/businessunits';

  const _query = new URLSearchParams();
  if (includeSchedulingDefaultMessageSeverities !== undefined && includeSchedulingDefaultMessageSeverities !== null) {
    _query.set('includeSchedulingDefaultMessageSeverities', String(includeSchedulingDefaultMessageSeverities));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a newly generated calendar link for the current user; if the current user has previously generated one, the generated link will be returned
 * @param {GenesysPKCEClient} client
 * @param { language?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementCalendarUrlIcs(client, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { language, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/calendar/url/ics';

  const _query = new URLSearchParams();
  if (language !== undefined && language !== null) {
    _query.set('language', String(language));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Delete the list of the historical data import entries
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementHistoricaldataBulkRemoveJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/historicaldata/bulk/remove/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Trigger validation process for historical import
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementHistoricaldataValidate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/historicaldata/validate';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get list of time off types configured in integration
 * @param {GenesysPKCEClient} client
 * @param {*} hrisIntegrationId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementIntegrationsHriTimeofftypesJobs(client, hrisIntegrationId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/integrations/hris/{hrisIntegrationId}/timeofftypes/jobs';
  _path = _path.replace('{' + 'hrisIntegrationId' + '}', encodeURIComponent(String(hrisIntegrationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Get agents work plans configuration
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitAgentsWorkplansQuery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agents/workplans/query';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query published schedules for given given time range for set of users
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitAgentschedulesSearch(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/agentschedules/search';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days with includeExceptions = true
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitHistoricaladherencequery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/historicaladherencequery';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Move the requested management unit to a new business unit
 * 
 * Returns status 200 if the management unit is already in the requested business unit
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitMove(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/move';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query published schedules for given given time range for set of users
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitSchedulesSearch(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/schedules/search';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a historical shrinkage report
 * 
 * The maximum supported range for historical shrinkage queries is up to 32 days. Historical Shrinkage for a given date range can be queried in two modes - granular and aggregated. To see granular shrinkage information, provide granularity in the request body.
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitShrinkageJobs(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/shrinkage/jobs';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a new time off limit object under management unit.
 * 
 * Only one limit object is allowed under management unit, so an attempt to create second object will fail. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeofflimits(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves time off limit related values based on a given set of filters. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values/query instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeofflimitsValuesQuery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/values/query';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Creates a new time off plan. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeoffplans instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffplans(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffplans';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new time off request
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffrequests(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Evaluate a list of time-off requests for auto-approval
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffrequestsEvaluateJobs(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/evaluate/jobs';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves integration statuses for a list of time off requests
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffrequestsIntegrationstatusQuery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/integrationstatus/query';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Fetches time off requests matching the conditions specified in the request body
 * 
 * Request body requires one of the following: statuses == [Pending] or date range to be specified and less than or equal to 33 days. All other fields are filters
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffrequestsQuery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/query';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves daily waitlist position for a list of time off requests
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitTimeoffrequestsWaitlistpositionsQuery(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeoffrequests/waitlistpositions/query';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query time off balances for a given user for specified activity code and dates
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitUserTimeoffbalanceJobs(client, managementUnitId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffbalance/jobs';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query time off balances for dates spanned by a given time off request
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} timeOffRequestId
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitUserTimeoffrequestTimeoffbalanceJobs(client, managementUnitId, userId, timeOffRequestId, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/{timeOffRequestId}/timeoffbalance/jobs';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));
  _path = _path.replace('{' + 'timeOffRequestId' + '}', encodeURIComponent(String(timeOffRequestId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    signal,
  });
}

/**
 * Estimates available time off for an agent
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} userId
 * @param {*} body
 * @param { includeOnly?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitUserTimeoffrequestsEstimate(client, managementUnitId, userId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeOnly, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/users/{userId}/timeoffrequests/estimate';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'userId' + '}', encodeURIComponent(String(userId)));

  const _query = new URLSearchParams();
  if (includeOnly !== undefined && includeOnly !== null) {
    _query.set('includeOnly', String(includeOnly));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Matches a shift trade. This route can only be called by the receiving agent
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/{tradeId}/match/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param {*} tradeId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWeekShifttradeMatch(client, managementUnitId, weekDateId, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/{tradeId}/match';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Adds a shift trade
 * 
 * Deprecated. Use new route instead (/shifttrading/trades/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWeekShifttrades(client, managementUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Searches for potential shift trade matches for the current agent
 * 
 * Deprecated. Use new route instead (/businessunits/{businessUnitId}/shifttrading/unmatched/search/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWeekShifttradesSearch(client, managementUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceDownloadService, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/search';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates the state of a batch of shift trades
 * 
 * Admin functionality is not supported with "mine". Deprecated. Use new route instead (/businessunits/{buId}/shifttrading/trades/state/bulk/jobs)
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} weekDateId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWeekShifttradesStateBulk(client, managementUnitId, weekDateId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/weeks/{weekDateId}/shifttrades/state/bulk';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'weekDateId' + '}', encodeURIComponent(String(weekDateId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a copy of work plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWorkplanCopy(client, managementUnitId, workPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}/copy';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanId' + '}', encodeURIComponent(String(workPlanId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Validate Work Plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanId
 * @param {*} body
 * @param { expand?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWorkplanValidate(client, managementUnitId, workPlanId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { expand, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans/{workPlanId}/validate';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanId' + '}', encodeURIComponent(String(workPlanId)));

  const _query = new URLSearchParams();
  if (Array.isArray(expand)) {
    for (const item of expand) {
      if (item !== undefined && item !== null) _query.append('expand', String(item));
    }
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a copy of work plan rotation
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} workPlanRotationId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWorkplanrotationCopy(client, managementUnitId, workPlanRotationId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations/{workPlanRotationId}/copy';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'workPlanRotationId' + '}', encodeURIComponent(String(workPlanRotationId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new work plan rotation
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWorkplanrotations(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplanrotations';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a new work plan
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} body
 * @param { validationMode?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunitWorkplans(client, managementUnitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { validationMode, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/workplans';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));

  const _query = new URLSearchParams();
  if (validationMode !== undefined && validationMode !== null) {
    _query.set('validationMode', String(validationMode));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add a management unit
 * 
 * It may take a minute or two for a new management unit to be available for api operations
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementManagementunits(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/managementunits';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Mark a list of notifications as read or unread
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementNotificationsUpdate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/notifications/update';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get published schedule for the current user
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementSchedules(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/schedules';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Agent starts an async job to edit a shift request by updating the start time of one or more activities.
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementSelfscheduleJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/selfschedule/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Agent starts async job to search for best time for offers
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementSelfscheduleOffersJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/selfschedule/offers/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Updates a shift trade. This route can only be called by the initiating user
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementShifttradingTradeJobs(client, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/jobs';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Matches a shift trade. This route can only be called by the receiving user
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementShifttradingTradeMatchJobs(client, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/match/jobs';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update trade state by a user
 * @param {GenesysPKCEClient} client
 * @param {*} tradeId
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementShifttradingTradeStateJobs(client, tradeId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  let _path = '/api/v2/workforcemanagement/shifttrading/trades/{tradeId}/state/jobs';
  _path = _path.replace('{' + 'tradeId' + '}', encodeURIComponent(String(tradeId)));

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Add a shift trade job
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { forceAsync?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementShifttradingTradesJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/shifttrading/trades/jobs';

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieve all my shift trades where I am either the initiating or receiving user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { forceAsync?: *, forceDownloadService?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementShifttradingTradesMineQueryJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { forceAsync, forceDownloadService, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/shifttrading/trades/mine/query/jobs';

  const _query = new URLSearchParams();
  if (forceAsync !== undefined && forceAsync !== null) {
    _query.set('forceAsync', String(forceAsync));
  }
  if (forceDownloadService !== undefined && forceDownloadService !== null) {
    _query.set('forceDownloadService', String(forceDownloadService));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a teams historical adherence report
 * 
 * The maximum supported range for historical adherence queries is 31 days, or 7 days with includeExceptions = true
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTeamAdherenceHistorical(client, teamId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/teams/{teamId}/adherence/historical';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Request a historical shrinkage report
 * 
 * The maximum supported range for historical shrinkage queries is up to 32 days
 * @param {GenesysPKCEClient} client
 * @param {*} teamId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTeamShrinkageJobs(client, teamId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/teams/{teamId}/shrinkage/jobs';
  _path = _path.replace('{' + 'teamId' + '}', encodeURIComponent(String(teamId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Query time off balances for the current user for specified activity code and dates
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTimeoffbalanceJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeoffbalance/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Queries available time off for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTimeofflimitsAvailableQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeofflimits/available/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Create a time off request for the current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTimeoffrequests(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeoffrequests';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Estimates available time off for current user
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { includeOnly?: *, signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTimeoffrequestsEstimate(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { includeOnly, signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeoffrequests/estimate';

  const _query = new URLSearchParams();
  if (includeOnly !== undefined && includeOnly !== null) {
    _query.set('includeOnly', String(includeOnly));
  }

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Retrieves integration statuses for a list of current user time off requests
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementTimeoffrequestsIntegrationstatusQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/timeoffrequests/integrationstatus/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get agent unavailable times
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementUnavailabletimesQuery(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/unavailabletimes/query';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Validates proposed changes to an agent's unavailable time spans against scheduling rules and constraints for a specific week
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementUnavailabletimesValidationJobs(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/unavailabletimes/validation/jobs';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Get a list of UserScheduleAdherence records for the requested users
 * @param {GenesysPKCEClient} client
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function postWorkforcemanagementUsersActivity(client, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  const _path = '/api/v2/workforcemanagement/users/activity';

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('POST', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update integrations for agent
 * @param {GenesysPKCEClient} client
 * @param {*} agentId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWorkforcemanagementAgentIntegrationsHris(client, agentId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/agents/{agentId}/integrations/hris';
  _path = _path.replace('{' + 'agentId' + '}', encodeURIComponent(String(agentId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Sets daily values for a date range of time-off limit object
 * 
 * Note that only limit daily values can be set through API, allocated and waitlisted values are read-only for time-off limit API
 * @param {GenesysPKCEClient} client
 * @param {*} businessUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWorkforcemanagementBusinessunitTimeofflimitValues(client, businessUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values';
  _path = _path.replace('{' + 'businessUnitId' + '}', encodeURIComponent(String(businessUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Sets daily values for a date range of time off limit object
 * 
 * Note that only limit daily values can be set through API, allocated and waitlisted values are read-only for time off limit API. Deprecated: Use /api/v2/workforcemanagement/businessunits/{businessUnitId}/timeofflimits/{timeOffLimitId}/values instead
 * @deprecated
 * @param {GenesysPKCEClient} client
 * @param {*} managementUnitId
 * @param {*} timeOffLimitId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWorkforcemanagementManagementunitTimeofflimitValues(client, managementUnitId, timeOffLimitId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/managementunits/{managementUnitId}/timeofflimits/{timeOffLimitId}/values';
  _path = _path.replace('{' + 'managementUnitId' + '}', encodeURIComponent(String(managementUnitId)));
  _path = _path.replace('{' + 'timeOffLimitId' + '}', encodeURIComponent(String(timeOffLimitId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

/**
 * Update an agent's schedule set preference
 * @param {GenesysPKCEClient} client
 * @param {*} bidId
 * @param {*} body
 * @param { signal?: AbortSignal } [options]
 */
export async function putWorkforcemanagementSchedulebidPreference(client, bidId, body, options = {}) {
  if (!(client instanceof GenesysPKCEClient) && (!client || typeof client.request !== 'function')) {
    throw new TypeError('Expected a GenesysPKCEClient instance');
  }
  const { signal } = options || {};
  let _path = '/api/v2/workforcemanagement/schedulebids/{bidId}/preference';
  _path = _path.replace('{' + 'bidId' + '}', encodeURIComponent(String(bidId)));

  const _query = new URLSearchParams();

  const _headers = {};

  return client.request('PUT', _path, {
    query: _query,
    headers: _headers,
    body,
    signal,
  });
}

