import React from 'react';

export const SkeletonCard = () => (
  <div className="shimmer-card animate-fade-in">
    <div className="shimmer-wrapper shimmer-title" style={{ marginBottom: '16px' }} />
    <div className="shimmer-wrapper shimmer-value" style={{ marginBottom: '12px' }} />
    <div className="shimmer-wrapper shimmer-line-short" />
  </div>
);

export const SkeletonRow = ({ cols = 5 }) => (
  <tr style={{ height: '56px' }}>
    {Array.from({ length: cols }).map((_, idx) => (
      <td key={idx}>
        <div className="shimmer-wrapper" style={{ height: '16px', width: idx === 0 ? '40px' : idx === 1 ? '140px' : '90px' }} />
      </td>
    ))}
  </tr>
);

export const SkeletonTable = ({ rows = 5, cols = 5 }) => (
  <div className="table-container animate-fade-in" style={{ border: '1px solid var(--border)' }}>
    <table className="table">
      <thead>
        <tr>
          {Array.from({ length: cols }).map((_, idx) => (
            <th key={idx}>
              <div className="shimmer-wrapper" style={{ height: '14px', width: '60px' }} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, idx) => (
          <SkeletonRow key={idx} cols={cols} />
        ))}
      </tbody>
    </table>
  </div>
);

export const SkeletonChart = () => (
  <div className="card flex flex-column justify-between animate-fade-in" style={{ height: '300px' }}>
    <div className="flex flex-column gap-2" style={{ marginBottom: '24px' }}>
      <div className="shimmer-wrapper shimmer-title" />
      <div className="shimmer-wrapper shimmer-line-short" />
    </div>
    <div className="shimmer-wrapper flex-grow" style={{ width: '100%', borderRadius: '4px' }} />
  </div>
);

export const SkeletonSystemHealth = () => (
  <div className="flex flex-column gap-6 animate-fade-in">
    {/* Banner shimmer */}
    <div className="card text-center flex flex-column align-center gap-4" style={{ padding: '32px', backgroundColor: 'white' }}>
      <div className="shimmer-wrapper" style={{ height: '64px', width: '120px', margin: '0 auto' }} />
      <div className="shimmer-wrapper" style={{ height: '18px', width: '220px', margin: '8px auto 0' }} />
      <div className="flex justify-center gap-8 wrap" style={{ width: '100%', maxWidth: '800px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-column align-center gap-2">
            <div className="shimmer-wrapper" style={{ height: '14px', width: '80px' }} />
            <div className="shimmer-wrapper" style={{ height: '18px', width: '60px' }} />
          </div>
        ))}
      </div>
    </div>

    {/* Services Grid shimmer (3 columns) */}
    <div className="grid grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="card flex flex-column justify-between gap-4" style={{ padding: '24px', backgroundColor: 'white' }}>
          <div className="flex justify-between align-start">
            <div className="flex flex-column gap-2" style={{ width: '60%' }}>
              <div className="shimmer-wrapper" style={{ height: '16px', width: '80%' }} />
              <div className="shimmer-wrapper" style={{ height: '12px', width: '50%' }} />
            </div>
            <div className="shimmer-wrapper" style={{ height: '20px', width: '40px' }} />
          </div>
          <div className="flex flex-column gap-2">
            <div className="shimmer-wrapper" style={{ height: '12px', width: '40%' }} />
            <div className="shimmer-wrapper" style={{ height: '40px', width: '100%' }} />
          </div>
          <div className="grid grid-cols-3 gap-2" style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-column gap-1">
                <div className="shimmer-wrapper" style={{ height: '10px', width: '100%' }} />
                <div className="shimmer-wrapper" style={{ height: '12px', width: '70%' }} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Charts / Incident Log grid */}
    <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '376px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '180px', marginBottom: '8px' }} />
        <div className="shimmer-wrapper" style={{ height: '12px', width: '240px', marginBottom: '24px' }} />
        <div className="shimmer-wrapper" style={{ height: '240px', width: '100%' }} />
      </div>
      <div className="card flex flex-column justify-between" style={{ padding: '24px', backgroundColor: 'white', height: '376px' }}>
        <div className="flex flex-column gap-3" style={{ height: '100%' }}>
          <div>
            <div className="shimmer-wrapper" style={{ height: '18px', width: '120px', marginBottom: '8px' }} />
            <div className="shimmer-wrapper" style={{ height: '12px', width: '200px', marginBottom: '16px' }} />
          </div>
          <div className="flex flex-column gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex justify-between align-start" style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: '4px' }}>
                <div className="flex flex-column gap-2" style={{ width: '70%' }}>
                  <div className="shimmer-wrapper" style={{ height: '14px', width: '90%' }} />
                  <div className="shimmer-wrapper" style={{ height: '10px', width: '60%' }} />
                </div>
                <div className="shimmer-wrapper" style={{ height: '16px', width: '60px' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* DC Map Grid (12 items) */}
    <div className="flex flex-column gap-4">
      <div className="shimmer-wrapper" style={{ height: '18px', width: '160px' }} />
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div key={idx} className="card flex flex-column gap-3" style={{ padding: '16px 20px', backgroundColor: 'white' }}>
            <div className="flex justify-between align-center">
              <div className="shimmer-wrapper" style={{ height: '14px', width: '80px' }} />
              <div className="shimmer-wrapper" style={{ height: '10px', width: '10px', borderRadius: '50%' }} />
            </div>
            <div className="flex flex-column gap-2">
              <div className="flex justify-between">
                <div className="shimmer-wrapper" style={{ height: '11px', width: '50px' }} />
                <div className="shimmer-wrapper" style={{ height: '11px', width: '60px' }} />
              </div>
              <div className="flex justify-between">
                <div className="shimmer-wrapper" style={{ height: '11px', width: '60px' }} />
                <div className="shimmer-wrapper" style={{ height: '11px', width: '40px' }} />
              </div>
            </div>
            <div className="shimmer-wrapper" style={{ height: '6px', width: '100%', borderRadius: '3px', marginTop: '4px' }} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SkeletonAlerts = () => (
  <div className="flex flex-column gap-6 animate-fade-in">
    {/* 4 Summary Cards */}
    <div className="grid grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="card flex flex-column justify-between" style={{ padding: '20px', backgroundColor: 'white', height: '110px' }}>
          <div className="shimmer-wrapper" style={{ height: '14px', width: '80px' }} />
          <div className="shimmer-wrapper" style={{ height: '32px', width: '40px', marginTop: '8px' }} />
        </div>
      ))}
    </div>

    {/* Alerts Table Shimmer */}
    <div className="flex flex-column gap-3">
      <div className="shimmer-wrapper" style={{ height: '20px', width: '140px' }} />
      <SkeletonTable rows={10} cols={7} />
    </div>

    {/* Rules Config List Shimmer */}
    <div className="card flex flex-column gap-4" style={{ padding: '24px', backgroundColor: 'white' }}>
      <div className="shimmer-wrapper" style={{ height: '18px', width: '180px' }} />
      <div className="flex flex-column gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex justify-between align-center" style={{ padding: '12px 16px', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <div className="flex align-center gap-3" style={{ width: '60%' }}>
              <div className="shimmer-wrapper" style={{ height: '14px', width: '100px' }} />
              <div className="shimmer-wrapper" style={{ height: '12px', width: '150px' }} />
            </div>
            <div className="flex align-center gap-3">
              <div className="shimmer-wrapper" style={{ height: '20px', width: '40px', borderRadius: '10px' }} />
              <div className="shimmer-wrapper" style={{ height: '24px', width: '40px', borderRadius: '12px' }} />
              <div className="shimmer-wrapper" style={{ height: '16px', width: '16px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SkeletonLiquidity = () => (
  <div className="flex flex-column gap-6 animate-fade-in">
    {/* Charts */}
    <div className="grid grid-cols-2 gap-6">
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '344px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '200px', marginBottom: '24px' }} />
        <div className="shimmer-wrapper" style={{ height: '250px', width: '100%' }} />
      </div>
      <div className="card flex flex-column justify-between" style={{ padding: '24px', backgroundColor: 'white', height: '344px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '180px', marginBottom: '20px' }} />
        <div className="shimmer-wrapper" style={{ height: '220px', width: '220px', borderRadius: '50%', margin: '0 auto' }} />
      </div>
    </div>

    {/* Regional Accounts */}
    <div className="flex flex-column gap-4">
      <div className="shimmer-wrapper" style={{ height: '20px', width: '160px' }} />
      <div className="flex flex-column gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card flex flex-column gap-3" style={{ padding: '24px', backgroundColor: 'white' }}>
            <div className="flex justify-between align-center">
              <div className="flex align-center gap-3" style={{ width: '40%' }}>
                <div className="shimmer-wrapper" style={{ height: '18px', width: '100px' }} />
                <div className="shimmer-wrapper" style={{ height: '16px', width: '50px' }} />
              </div>
              <div className="shimmer-wrapper" style={{ height: '32px', width: '140px' }} />
            </div>
            <div className="grid grid-cols-3 gap-6" style={{ margin: '8px 0' }}>
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="flex flex-column gap-2">
                  <div className="shimmer-wrapper" style={{ height: '12px', width: '70px' }} />
                  <div className="shimmer-wrapper" style={{ height: '16px', width: '100px' }} />
                </div>
              ))}
            </div>
            <div className="shimmer-wrapper" style={{ height: '8px', width: '100%', borderRadius: '4px' }} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SkeletonAnalytics = () => (
  <div className="flex flex-column gap-6 animate-fade-in">
    {/* Date selector bar */}
    <div className="card flex justify-between align-center" style={{ padding: '16px 24px', backgroundColor: 'white' }}>
      <div className="shimmer-wrapper" style={{ height: '16px', width: '120px' }} />
      <div className="shimmer-wrapper" style={{ height: '32px', width: '200px' }} />
    </div>

    {/* Grid of charts */}
    <div className="grid grid-cols-2 gap-6">
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '344px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '160px', marginBottom: '24px' }} />
        <div className="shimmer-wrapper" style={{ height: '240px', width: '100%' }} />
      </div>
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '344px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '180px', marginBottom: '24px' }} />
        <div className="shimmer-wrapper" style={{ height: '240px', width: '100%' }} />
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6">
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '320px', gridColumn: 'span 2' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '220px', marginBottom: '24px' }} />
        <div className="shimmer-wrapper" style={{ height: '220px', width: '100%' }} />
      </div>
      <div className="card" style={{ padding: '24px', backgroundColor: 'white', height: '320px' }}>
        <div className="shimmer-wrapper" style={{ height: '18px', width: '160px', marginBottom: '16px' }} />
        <div className="flex flex-column gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex justify-between align-center">
              <div className="shimmer-wrapper" style={{ height: '12px', width: '60px' }} />
              <div className="shimmer-wrapper" style={{ height: '12px', width: '80px' }} />
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Banks Table */}
    <div className="flex flex-column gap-3">
      <div className="shimmer-wrapper" style={{ height: '20px', width: '180px' }} />
      <SkeletonTable rows={10} cols={7} />
    </div>
  </div>
);

export const SkeletonSettings = () => (
  <div className="grid grid-cols-4 gap-6 animate-fade-in" style={{ gridTemplateColumns: '280px 1fr' }}>
    {/* Sidebar Tabs */}
    <div className="card flex flex-column gap-2" style={{ padding: '16px', backgroundColor: 'white', height: 'fit-content' }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="shimmer-wrapper" style={{ height: '40px', width: '100%', borderRadius: '6px' }} />
      ))}
    </div>

    {/* Active Tab Panel */}
    <div className="card flex flex-column gap-6" style={{ padding: '32px', backgroundColor: 'white' }}>
      <div className="flex flex-column gap-2">
        <div className="shimmer-wrapper" style={{ height: '20px', width: '150px' }} />
        <div className="shimmer-wrapper" style={{ height: '14px', width: '280px' }} />
      </div>
      <hr style={{ border: 'none', borderBottom: '1px solid var(--border)', margin: '0' }} />
      
      {/* Form groups */}
      <div className="flex flex-column gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-column gap-2">
            <div className="shimmer-wrapper" style={{ height: '14px', width: '120px' }} />
            <div className="shimmer-wrapper" style={{ height: '40px', width: '100%', borderRadius: '6px' }} />
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-3" style={{ marginTop: '16px' }}>
        <div className="shimmer-wrapper" style={{ height: '36px', width: '80px', borderRadius: '4px' }} />
        <div className="shimmer-wrapper" style={{ height: '36px', width: '100px', borderRadius: '4px' }} />
      </div>
    </div>
  </div>
);
