'use client'

import { useSection } from '@based-cms/client/react'
import { teamSection } from '@/lib/sections'

/**
 * Client component: `useSection` subscribes to the CMS, so edits in the
 * dashboard show up here live without a reload.
 */
export function LiveTeam() {
  const team = useSection(teamSection)

  return (
    <section style={{ padding: '2rem 0' }}>
      <h2>Team</h2>
      {team === undefined ? (
        <p>Loading team...</p>
      ) : team.length === 0 ? (
        <p style={{ color: '#666' }}>Add team members in the CMS dashboard.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '1rem',
          }}
        >
          {[...team]
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((member, i) => (
              <div
                key={i}
                style={{
                  border: '1px solid #eee',
                  borderRadius: 8,
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                {member.image && (
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      margin: '0 auto 0.5rem',
                    }}
                  />
                )}
                <h3 style={{ margin: 0 }}>{member.name}</h3>
                <p style={{ margin: '0.25rem 0', color: '#666', fontSize: 14 }}>
                  {member.role}
                </p>
                {member.bio && <p style={{ fontSize: 13, color: '#888' }}>{member.bio}</p>}
              </div>
            ))}
        </div>
      )}
    </section>
  )
}
